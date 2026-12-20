package com.vestora.app

import android.annotation.SuppressLint
import android.content.Context
import android.content.ClipData
import android.content.ClipboardManager
import android.graphics.Color
import android.graphics.Typeface
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.http.SslError
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.webkit.SslErrorHandler
import android.webkit.WebChromeClient
import android.webkit.JavascriptInterface
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import java.util.Locale

class MainActivity : ComponentActivity() {
    private lateinit var root: FrameLayout
    private lateinit var webView: WebView
    private lateinit var splashView: View
    private lateinit var offlineView: View
    private var loadFailed = false
    private lateinit var clipboardManager: ClipboardManager
    private val supportedLanguages = setOf("ar", "en", "fr", "es", "it", "ru")

    private val navy = Color.rgb(13, 24, 34)
    private val mint = Color.rgb(47, 227, 184)
    private val pageUrl = "https://ahsbhehn-max.github.io/Test/"

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Keep app content below the status bar and above navigation.
        window.statusBarColor = navy
        window.navigationBarColor = navy
        @Suppress("DEPRECATION")
        window.decorView.systemUiVisibility = 0

        clipboardManager = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager

        root = FrameLayout(this).apply {
            setBackgroundColor(navy)
            fitsSystemWindows = true
        }

        webView = WebView(this).apply {
            setBackgroundColor(Color.WHITE)
            isVerticalScrollBarEnabled = false
            isHorizontalScrollBarEnabled = false
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.databaseEnabled = true
            settings.loadsImagesAutomatically = true
            settings.javaScriptCanOpenWindowsAutomatically = false
            settings.setSupportMultipleWindows(false)
            webChromeClient = WebChromeClient()
            addJavascriptInterface(AppClipboardBridge(), "AndroidClipboard")
            webViewClient = object : WebViewClient() {
                override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
                    super.onPageStarted(view, url, favicon)
                    installClipboardSupport(view)
                    loadFailed = false
                    if (offlineView.parent != null) root.removeView(offlineView)
                }

                override fun onPageFinished(view: WebView?, url: String?) {
                    super.onPageFinished(view, url)
                    if (loadFailed) return
                    if (offlineView.parent != null) root.removeView(offlineView)
                    if (splashView.parent != null) {
                        webView.alpha = 0f
                        webView.scaleX = 0.985f
                        webView.scaleY = 0.985f
                        webView.visibility = View.VISIBLE
                        webView.animate().alpha(1f).scaleX(1f).scaleY(1f).setDuration(480).start()
                        splashView.animate().alpha(0f).scaleX(1.035f).scaleY(1.035f)
                            .setDuration(360)
                            .withEndAction { if (splashView.parent != null) root.removeView(splashView) }
                            .start()
                    } else {
                        webView.visibility = View.VISIBLE
                    }
                }

                override fun onReceivedError(view: WebView?, request: WebResourceRequest?, error: WebResourceError?) {
                    super.onReceivedError(view, request, error)
                    if (request?.isForMainFrame == true) showOffline()
                }

                @Suppress("DEPRECATION")
                override fun onReceivedError(view: WebView?, errorCode: Int, description: String?, failingUrl: String?) {
                    super.onReceivedError(view, errorCode, description, failingUrl)
                    if (android.os.Build.VERSION.SDK_INT < android.os.Build.VERSION_CODES.M) showOffline()
                }

                override fun onReceivedSslError(view: WebView?, handler: SslErrorHandler?, error: SslError?) {
                    handler?.cancel()
                    showOffline()
                }
            }
        }

        root.addView(webView, FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
        ))

        splashView = createSplashView()
        offlineView = createOfflineView()

        if (hasInternet()) {
            root.addView(splashView, FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            ))
            webView.visibility = View.INVISIBLE
            webView.loadUrl(pageUrl)
        } else {
            showOffline()
        }

        setContentView(root)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (offlineView.parent != null) {
                    if (hasInternet()) retryLoading() else finish()
                } else if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    finish()
                }
            }
        })
    }

    private fun createSplashView(): View {
        val container = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(28), dp(24), dp(28), dp(24))
            setBackgroundColor(navy)
        }

        val logo = ImageView(this).apply {
            setImageResource(R.drawable.ic_launcher)
            scaleType = ImageView.ScaleType.FIT_CENTER
        }
        container.addView(logo, LinearLayout.LayoutParams(dp(116), dp(116)))

        val name = TextView(this).apply {
            text = "VESTORA"
            setTextColor(Color.WHITE)
            textSize = 30f
            letterSpacing = 0.18f
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        container.addView(name, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(20) })

        val tagline = TextView(this).apply {
            text = localized("tagline")
            setTextColor(Color.rgb(190, 205, 211))
            textSize = 14f
            gravity = Gravity.CENTER
        }
        container.addView(tagline, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(8) })

        val footer = TextView(this).apply {
            text = "الإصدار 3.5.1"
            setTextColor(Color.rgb(130, 151, 160))
            textSize = 12f
            gravity = Gravity.CENTER
        }
        container.addView(footer, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(46) })

        return container
    }

    private fun createOfflineView(): View {
        val container = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER
            setPadding(dp(30), dp(28), dp(30), dp(28))
            setBackgroundColor(navy)
        }

        val symbol = TextView(this).apply {
            text = "⌁"
            setTextColor(mint)
            textSize = 72f
            typeface = Typeface.create("sans-serif-light", Typeface.NORMAL)
            gravity = Gravity.CENTER
        }
        container.addView(symbol, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, dp(100)
        ))

        val title = TextView(this).apply {
            text = localized("offline_title")
            setTextColor(Color.WHITE)
            textSize = 23f
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        container.addView(title, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(18) })

        val detail = TextView(this).apply {
            text = localized("offline_detail")
            setTextColor(Color.rgb(190, 205, 211))
            textSize = 15f
            gravity = Gravity.CENTER
            setLineSpacing(dp(5).toFloat(), 1f)
        }
        container.addView(detail, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(12) })

        val retry = Button(this).apply {
            text = localized("retry")
            isAllCaps = false
            textSize = 15f
            setTextColor(navy)
            backgroundTintList = android.content.res.ColorStateList.valueOf(mint)
            setOnClickListener { retryLoading() }
        }
        container.addView(retry, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, dp(52)
        ).apply {
            topMargin = dp(30)
            leftMargin = dp(12)
            rightMargin = dp(12)
        })

        val brand = TextView(this).apply {
            text = "VESTORA"
            setTextColor(Color.rgb(130, 151, 160))
            textSize = 12f
            gravity = Gravity.CENTER
        }
        container.addView(brand, LinearLayout.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT
        ).apply { topMargin = dp(42) })

        return container
    }


    private fun deviceLanguage(): String {
        val language = Locale.getDefault().language.lowercase(Locale.ROOT)
        return if (language in supportedLanguages) language else "en"
    }

    private fun localized(key: String): String {
        val language = deviceLanguage()
        val strings = mapOf(
            "tagline" to mapOf("ar" to "منصتك لإدارة حسابك بكل سهولة", "en" to "Your platform to manage your account with ease", "fr" to "Votre plateforme pour gérer votre compte facilement", "es" to "Tu plataforma para gestionar tu cuenta fácilmente", "it" to "La tua piattaforma per gestire il conto con facilità", "ru" to "Платформа для удобного управления вашим аккаунтом"),
            "offline_title" to mapOf("ar" to "لا يوجد اتصال بالإنترنت", "en" to "No internet connection", "fr" to "Aucune connexion Internet", "es" to "Sin conexión a Internet", "it" to "Nessuna connessione Internet", "ru" to "Нет подключения к интернету"),
            "offline_detail" to mapOf("ar" to "يبدو أن الاتصال انقطع. تحقق من شبكة Wi-Fi أو بيانات الهاتف، ثم حاول الاتصال من جديد.", "en" to "Your connection seems to be unavailable. Check your Wi-Fi or mobile data, then try again.", "fr" to "La connexion semble indisponible. Vérifiez le Wi-Fi ou les données mobiles, puis réessayez.", "es" to "Parece que no hay conexión. Comprueba el Wi-Fi o los datos móviles e inténtalo de nuevo.", "it" to "La connessione non è disponibile. Controlla il Wi-Fi o i dati mobili e riprova.", "ru" to "Похоже, соединение отсутствует. Проверьте Wi-Fi или мобильный интернет и повторите попытку."),
            "retry" to mapOf("ar" to "إعادة المحاولة", "en" to "Try again", "fr" to "Réessayer", "es" to "Reintentar", "it" to "Riprova", "ru" to "Повторить")
        )
        return strings[key]?.get(language) ?: strings[key]?.get("en") ?: key
    }


    private inner class AppClipboardBridge {
        @JavascriptInterface
        fun copyText(value: String?): Boolean {
            return try {
                clipboardManager.setPrimaryClip(ClipData.newPlainText("VESTORA", value.orEmpty()))
                true
            } catch (_: Exception) {
                false
            }
        }

        @JavascriptInterface
        fun readText(): String {
            return try {
                if (clipboardManager.hasPrimaryClip()) {
                    clipboardManager.primaryClip?.getItemAt(0)?.coerceToText(this@MainActivity)?.toString().orEmpty()
                } else ""
            } catch (_: Exception) {
                ""
            }
        }
    }

    private fun installClipboardSupport(view: WebView?) {
        val script = """
            (function() {
              try {
                const bridge = window.AndroidClipboard;
                if (!bridge) return;
                const clipboard = {
                  writeText: function(value) {
                    return new Promise(function(resolve, reject) {
                      try {
                        if (bridge.copyText(String(value)) === true) resolve();
                        else reject(new Error('Clipboard write failed'));
                      } catch (error) { reject(error); }
                    });
                  },
                  readText: function() {
                    return Promise.resolve(bridge.readText());
                  }
                };
                Object.defineProperty(navigator, 'clipboard', {
                  configurable: true,
                  value: clipboard
                });
              } catch (error) {}
            })();
        """.trimIndent()
        view?.evaluateJavascript(script, null)
    }

    private fun showOffline() {
        runOnUiThread {
            if (!::root.isInitialized || !::offlineView.isInitialized) return@runOnUiThread
            loadFailed = true
            if (splashView.parent != null) root.removeView(splashView)
            webView.visibility = View.GONE
            if (offlineView.parent == null) {
                root.addView(offlineView, FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                ))
            }
        }
    }

    private fun retryLoading() {
        if (!hasInternet()) {
            showOffline()
            return
        }
        loadFailed = false
        if (offlineView.parent != null) root.removeView(offlineView)
        if (splashView.parent == null) {
            root.addView(splashView, FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            ))
        }
        webView.visibility = View.INVISIBLE
        webView.loadUrl(pageUrl)
    }

    private fun hasInternet(): Boolean {
        val manager = getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val network = manager.activeNetwork ?: return false
        val capabilities = manager.getNetworkCapabilities(network) ?: return false
        return capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
            capabilities.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
    }

    private fun dp(value: Int): Int = (value * resources.displayMetrics.density).toInt()

    override fun onDestroy() {
        if (::webView.isInitialized) {
            webView.stopLoading()
            webView.webChromeClient = null
            webView.webViewClient = WebViewClient()
            webView.destroy()
        }
        super.onDestroy()
    }
}
