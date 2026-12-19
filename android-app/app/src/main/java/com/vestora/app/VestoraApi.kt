package com.vestora.app

import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

object VestoraApi {
    private const val BASE = "https://ntfhhziksxcnmuqypkuw.supabase.co"
    private const val KEY = "sb_publishable_DtPFAS_L_1M2AThC4m4pgw_pBvV_yyn"

    private fun call(path:String, method:String="GET", body:JSONObject?=null, prefer:String?=null):String {
        val token=SupabaseAuth.accessToken() ?: throw IllegalStateException("يرجى تسجيل الدخول أولاً")
        val c=(URL(BASE+path).openConnection() as HttpURLConnection).apply {
            requestMethod=method; connectTimeout=15000; readTimeout=20000
            setRequestProperty("apikey",KEY)
            setRequestProperty("Authorization","Bearer $token")
            setRequestProperty("Content-Type","application/json")
            setRequestProperty("Accept","application/json")
            if(prefer!=null)setRequestProperty("Prefer",prefer)
            if(body!=null)doOutput=true
        }
        try {
            if(body!=null)c.outputStream.use{it.write(body.toString().toByteArray(Charsets.UTF_8))}
            val status=c.responseCode
            val stream=if(status in 200..299)c.inputStream else c.errorStream
            val text=stream?.bufferedReader(Charsets.UTF_8)?.use{it.readText()}.orEmpty()
            if(status !in 200..299) {
                val j=try{JSONObject(text)}catch(_:Exception){JSONObject()}
                throw IllegalStateException(j.optString("message").ifBlank{j.optString("details")}.ifBlank{j.optString("hint")}.ifBlank{"تعذر تنفيذ الطلب (HTTP $status)"})
            }
            return text
        } finally { c.disconnect() }
    }

    private fun rows(path:String)=JSONArray(call(path))
    private fun money(v:Double)=String.format(java.util.Locale.US,"%.2f",v)

    fun dashboard():JSONObject {
        val uid=SupabaseAuth.currentSession()?.userId ?: throw IllegalStateException("يرجى تسجيل الدخول")
        val filter="&user_id=eq.$uid"
        val deposits=rows("/rest/v1/deposits?select=id,amount,status,created_at&order=created_at.desc$filter")
        val withdrawals=rows("/rest/v1/withdrawals?select=id,amount,status,created_at&order=created_at.desc$filter")
        val ledger=rows("/rest/v1/transactions?select=amount,transaction_type,created_at&order=created_at.desc$filter")
        var total=0.0
        for(i in 0 until ledger.length()) total+=ledger.getJSONObject(i).optDouble("amount",0.0)
        var reserved=0.0
        for(i in 0 until withdrawals.length()) {
            val x=withdrawals.getJSONObject(i)
            if(x.optString("status")=="pending")reserved+=x.optDouble("amount",0.0)
        }
        val profile=rows("/rest/v1/profiles?select=referral_code&user_id=eq.$uid&limit=1")
        val allocations=try{rows("/rest/v1/trading_allocations?select=id,amount,started_at,lock_until,status&user_id=eq.$uid&status=eq.active&order=started_at.desc")}catch(_:Exception){JSONArray()}
        var trading=0.0
        for(i in 0 until allocations.length()) {
            val a=allocations.getJSONObject(i)
            val until=a.optString("lock_until")
            if(until.isBlank() || runCatching { java.time.Instant.parse(until).isAfter(java.time.Instant.now()) }.getOrDefault(false)) trading+=a.optDouble("amount",0.0)
        }
        val stats=try {
            val a=JSONArray(call("/rest/v1/rpc/my_referral_stats","POST",JSONObject()))
            if(a.length()>0)a.optJSONObject(0) ?: JSONObject() else JSONObject()
        } catch(_:Exception){JSONObject()}
        val ref=if(profile.length()>0)profile.getJSONObject(0).optString("referral_code","—") else "—"
        val base=total-reserved
        return JSONObject().put("balance",money(base-trading)).put("total",money(base)).put("trading",money(trading))
            .put("deposits",deposits.length()).put("withdrawals",withdrawals.length()).put("referral",ref)
            .put("referralTotal",money(stats.optDouble("unclaimed",0.0)+stats.optDouble("claimed",0.0)))
            .put("referralUnclaimed",money(stats.optDouble("unclaimed",0.0))).put("referralCount",stats.optInt("referred_count",0))
            .put("allocations",allocations)
    }

    fun submitDeposit(amountText:String,network:String,tx:String) {
        val amount=amountText.toDoubleOrNull() ?: throw IllegalArgumentException("أدخل مبلغاً صحيحاً")
        if(amount<50)throw IllegalArgumentException("الحد الأدنى للإيداع 50 USDT")
        if(tx.trim().length !in 20..200)throw IllegalArgumentException("رقم المعاملة غير صحيح")
        val user=SupabaseAuth.currentSession() ?: throw IllegalStateException("يرجى تسجيل الدخول")
        val body=JSONObject().put("user_id",user.userId).put("amount",amount).put("network",network).put("tx_hash",tx.trim()).put("status","pending")
        call("/rest/v1/deposits","POST",body,"return=minimal")
    }

    fun submitWithdrawal(amountText:String,network:String,wallet:String) {
        val amount=amountText.toDoubleOrNull() ?: throw IllegalArgumentException("أدخل مبلغاً صحيحاً")
        if(amount<25)throw IllegalArgumentException("الحد الأدنى للسحب 25 USDT")
        val w=wallet.trim()
        val valid=if(network=="TRC20") Regex("^T[1-9A-HJ-NP-Za-km-z]{33}$").matches(w) else Regex("^0x[a-fA-F0-9]{40}$").matches(w)
        if(!valid)throw IllegalArgumentException("عنوان المحفظة غير صحيح لهذه الشبكة")
        call("/rest/v1/rpc/submit_withdrawal","POST",JSONObject().put("p_amount",amount).put("p_network",network).put("p_wallet_address",wallet.trim()))
    }

    fun referralTeam(): JSONArray = JSONArray(call("/rest/v1/rpc/my_referrals","POST",JSONObject()))

    fun claimReferralEarnings(): String {
        val result=call("/rest/v1/rpc/claim_referral_earnings","POST",JSONObject())
        return try { JSONArray(result).optString(0) } catch(_:Exception) { result.trim().trim(34.toChar()) }
    }

    fun startTrading(amountText:String) {
        val amount=amountText.toDoubleOrNull() ?: throw IllegalArgumentException("أدخل مبلغاً صحيحاً")
        if(amount<=0)throw IllegalArgumentException("المبلغ يجب أن يكون أكبر من صفر")
        call("/rest/v1/rpc/start_trading","POST",JSONObject().put("p_amount",amount))
    }

    fun stopTrading(allocationId:String) {
        call("/rest/v1/rpc/stop_trading","POST",JSONObject().put("p_allocation_id",allocationId))
    }

    fun accountResults(): JSONArray {
        val uid=SupabaseAuth.currentSession()?.userId ?: throw IllegalStateException("يرجى تسجيل الدخول")
        return rows("/rest/v1/account_results?select=result_date,pnl_amount,evidence&user_id=eq.$uid&order=result_date.desc")
    }
    fun submitSupport(name:String,email:String,message:String) {
        if(name.isBlank()||email.isBlank()||message.trim().length<3)throw IllegalArgumentException("أكمل بيانات رسالة الدعم")
        call("/rest/v1/rpc/submit_support","POST",JSONObject().put("p_name",name.trim()).put("p_email",email.trim()).put("p_message",message.trim()))
    }
}
