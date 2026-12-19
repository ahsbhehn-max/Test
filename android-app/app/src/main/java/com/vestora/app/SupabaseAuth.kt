package com.vestora.app

import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

object SupabaseAuth {
    private const val BASE_URL = "https://ntfhhziksxcnmuqypkuw.supabase.co"
    private const val PUBLIC_KEY = "sb_publishable_DtPFAS_L_1M2AThC4m4pgw_pBvV_yyn"

    @Volatile private var accessToken: String? = null
    @Volatile private var currentEmail: String? = null
    @Volatile private var currentUserId: String? = null

    data class Session(val email: String, val userId: String)

    fun accessToken(): String? = accessToken

    fun currentSession(): Session? {
        val token = accessToken ?: return null
        val email = currentEmail ?: return null
        val id = currentUserId ?: return null
        return Session(email, id)
    }

    fun signUp(email: String, password: String, fullName: String = "", referralCode: String = ""): Session {
        val response = request(
            path = "/auth/v1/signup",
            method = "POST",
            body = JSONObject()
                .put("email", email.trim())
                .put("password", password)
                .put("data", JSONObject().put("full_name", fullName.trim()).put("referral_code", referralCode.trim()))
        )
        val user = response.optJSONObject("user") ?: response
        val token = response.optString("access_token")
        val userEmail = user.optString("email", email.trim())
        val userId = user.optString("id")
        if (token.isBlank() || userId.isBlank()) {
            throw IllegalStateException("تم إنشاء الحساب. افحص بريدك الإلكتروني لتأكيده ثم سجّل الدخول.")
        }
        accessToken = token
        currentEmail = userEmail
        currentUserId = userId
        return Session(userEmail, userId)
    }

    fun signIn(email: String, password: String): Session {
        val response = request(
            path = "/auth/v1/token?grant_type=password",
            method = "POST",
            body = JSONObject().put("email", email.trim()).put("password", password)
        )
        val token = response.optString("access_token")
        val user = response.optJSONObject("user")
            ?: throw IllegalStateException("لم يرجع خادم Supabase بيانات المستخدم.")
        val userEmail = user.optString("email", email.trim())
        val userId = user.optString("id")
        if (token.isBlank() || userId.isBlank()) {
            throw IllegalStateException("لم يرجع خادم Supabase جلسة صالحة.")
        }
        accessToken = token
        currentEmail = userEmail
        currentUserId = userId
        return Session(userEmail, userId)
    }

    fun signOut() {
        val token = accessToken
        try {
            if (!token.isNullOrBlank()) {
                request("/auth/v1/logout", "POST", JSONObject(), token)
            }
        } finally {
            accessToken = null
            currentEmail = null
            currentUserId = null
        }
    }

    private fun request(path: String, method: String, body: JSONObject, bearer: String? = null): JSONObject {
        val connection = (URL(BASE_URL + path).openConnection() as HttpURLConnection).apply {
            requestMethod = method
            connectTimeout = 15000
            readTimeout = 15000
            setRequestProperty("apikey", PUBLIC_KEY)
            setRequestProperty("Content-Type", "application/json")
            setRequestProperty("Accept", "application/json")
            if (!bearer.isNullOrBlank()) setRequestProperty("Authorization", "Bearer $bearer")
            doOutput = true
        }
        try {
            connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            val status = connection.responseCode
            val stream = if (status in 200..299) connection.inputStream else connection.errorStream
            val text = stream?.bufferedReader(Charsets.UTF_8)?.use { it.readText() }.orEmpty()
            val json = if (text.isBlank()) JSONObject() else JSONObject(text)
            if (status !in 200..299) {
                val message = json.optString("msg")
                    .ifBlank { json.optString("message") }
                    .ifBlank { json.optString("error_description") }
                    .ifBlank { json.optString("error") }
                    .ifBlank { "تعذر الاتصال بالخادم (HTTP $status)." }
                throw IllegalStateException(message)
            }
            return json
        } finally {
            connection.disconnect()
        }
    }
}
