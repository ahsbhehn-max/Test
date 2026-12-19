package com.vestora.app

import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

/**
 * Minimal Supabase Auth client for the first integration step.
 * Uses only the project's public publishable key. Never put a service-role key in an APK.
 */
object SupabaseAuth {
    private const val BASE_URL = "https://ntfhhziksxcnmuqypkuw.supabase.co"
    private const val PUBLIC_KEY = "sb_publishable_DtPFAS_L_1M2AThC4m4pgw_pBvV_yyn"

    @Volatile
    private var accessToken: String? = null

    @Volatile
    private var currentEmail: String? = null

    data class Session(val email: String, val userId: String)

    fun accessToken(): String? = accessToken
\n    fun currentSession(): Session? {
        val token = accessToken ?: return null
        val email = currentEmail ?: return null
        return Session(email, "")
    }

    fun signUp(email: String, password: String): Session {\n        val response = request(\n            path = "/auth/v1/signup",\n            method = "POST",\n            body = JSONObject().put("email", email.trim()).put("password", password)\n        )\n        val user = response.optJSONObject("user") ?: response\n        val token = response.optString("access_token")\n        val userEmail = user.optString("email", email.trim())\n        if (token.isNotBlank()) { accessToken = token; currentEmail = userEmail }\n        else throw IllegalStateException("تم إنشاء الحساب. افحص بريدك الإلكتروني لتأكيده ثم سجّل الدخول.")\n        return Session(userEmail, user.optString("id"))\n    }\n\n    fun signIn(email: String, password: String): Session {
        val body = JSONObject()
            .put("email", email.trim())
            .put("password", password)

        val response = request(
            path = "/auth/v1/token?grant_type=password",
            method = "POST",
            body = body
        )

        val token = response.optString("access_token")
        val user = response.optJSONObject("user")
        if (token.isBlank() || user == null) {
            throw IllegalStateException("لم يرجع خادم Supabase جلسة تسجيل دخول صالحة.")
        }

        val userEmail = user.optString("email", email.trim())
        val userId = user.optString("id")
        accessToken = token
        currentEmail = userEmail
        return Session(userEmail, userId)
    }

    fun signOut() {
        val token = accessToken
        try {
            if (!token.isNullOrBlank()) {
                request(
                    path = "/auth/v1/logout",
                    method = "POST",
                    body = JSONObject(),
                    bearer = token
                )
            }
        } finally {
            accessToken = null
            currentEmail = null
        }
    }

    private fun request(
        path: String,
        method: String,
        body: JSONObject,
        bearer: String? = null
    ): JSONObject {
        val connection = (URL(BASE_URL + path).openConnection() as HttpURLConnection).apply {
            requestMethod = method
            connectTimeout = 15000
            readTimeout = 15000
            setRequestProperty("apikey", PUBLIC_KEY)
            setRequestProperty("Content-Type", "application/json")
            setRequestProperty("Accept", "application/json")
            if (!bearer.isNullOrBlank()) {
                setRequestProperty("Authorization", "Bearer $bearer")
            }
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
