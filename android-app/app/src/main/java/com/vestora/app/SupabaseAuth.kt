package com.vestora.app

import android.content.Context
import android.content.SharedPreferences
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

object SupabaseAuth {
    private const val BASE_URL = "https://ntfhhziksxcnmuqypkuw.supabase.co"
    private const val PUBLIC_KEY = "sb_publishable_DtPFAS_L_1M2AThC4m4pgw_pBvV_yyn"

    @Volatile private var accessToken: String? = null
    @Volatile private var currentEmail: String? = null
    @Volatile private var currentUserId: String? = null
    @Volatile private var refreshToken: String? = null
    @Volatile private var expiresAt: Long = 0L
    @Volatile private var preferences: SharedPreferences? = null

    data class Session(val email: String, val userId: String)

    fun initialize(context: Context) {
        preferences = context.applicationContext.getSharedPreferences("vestora_auth", Context.MODE_PRIVATE)
        val p = preferences ?: return
        accessToken = p.getString("access_token", null)
        refreshToken = p.getString("refresh_token", null)
        currentEmail = p.getString("email", null)
        currentUserId = p.getString("user_id", null)
        expiresAt = p.getLong("expires_at", 0L)
    }

    fun accessToken(): String? {
        if (accessToken.isNullOrBlank()) return null
        if (expiresAt > 0L && expiresAt <= System.currentTimeMillis() / 1000L + 60L) refreshSession()
        return accessToken
    }

    @Synchronized private fun saveSession(response: JSONObject, email: String, userId: String) {
        accessToken = response.optString("access_token").takeIf { it.isNotBlank() }
        refreshToken = response.optString("refresh_token").takeIf { it.isNotBlank() } ?: refreshToken
        currentEmail = email
        currentUserId = userId
        val expiresIn = response.optLong("expires_in", 3600L)
        expiresAt = response.optLong("expires_at", System.currentTimeMillis() / 1000L + expiresIn)
        preferences?.edit()?.putString("access_token", accessToken)
            ?.putString("refresh_token", refreshToken)?.putString("email", email)
            ?.putString("user_id", userId)?.putLong("expires_at", expiresAt)?.apply()
    }

    @Synchronized private fun refreshSession() {
        val refresh = refreshToken ?: return
        try {
            val response = request(
                path = "/auth/v1/token?grant_type=refresh_token",
                method = "POST",
                body = JSONObject().put("refresh_token", refresh)
            )
            val user = response.optJSONObject("user")
            val email = user?.optString("email")?.takeIf { it.isNotBlank() } ?: currentEmail ?: return
            val id = user?.optString("id")?.takeIf { it.isNotBlank() } ?: currentUserId ?: return
            saveSession(response, email, id)
        } catch (_: Exception) {
            accessToken = null
            preferences?.edit()?.clear()?.apply()
        }
    }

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
        saveSession(response, userEmail, userId)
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
            refreshToken = null
            currentEmail = null
            currentUserId = null
            expiresAt = 0L
            preferences?.edit()?.clear()?.apply()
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
