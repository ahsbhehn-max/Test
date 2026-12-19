package com.vestora.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.core.view.WindowCompat
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.filled.ChatBubbleOutline
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.ShowChart
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material3.*
import androidx.compose.runtime.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.window.Dialog

private val Canvas = Color(0xFFEEF0F3)
private val CardWhite = Color(0xFFFFFFFF)
private val Ink = Color(0xFF141821)
private val Black = Color(0xFF151515)
private val Muted = Color(0xFF5D6673)
private val Line = Color(0xFFE1E5EA)
private val Mint = Color(0xFF2FE3B8)
private val Teal = Color(0xFF0B8A74)
private val Positive = Color(0xFF13805F)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(238, 240, 243)
        window.navigationBarColor = android.graphics.Color.rgb(238, 240, 243)
        WindowCompat.setDecorFitsSystemWindows(window, true)
        setContent { VestoraApp() }
    }
}

private enum class Screen(val title: String, val icon: ImageVector) {
    HOME("الرئيسية", Icons.Filled.Home),
    ACCOUNT("حسابي", Icons.Filled.Person),
    DEPOSIT("إيداع", Icons.Filled.ArrowDownward),
    WITHDRAW("سحب", Icons.Filled.ArrowUpward),
    SUPPORT("الدعم", Icons.Filled.ChatBubbleOutline)
}

@Composable
private fun VestoraApp() {
    var selected by remember { mutableStateOf(Screen.HOME) }
    var showLogin by remember { mutableStateOf(false) }
    var isLoggedIn by remember { mutableStateOf(false) }
    var email by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var authLoading by remember { mutableStateOf(false) }
    var authError by remember { mutableStateOf<String?>(null) }
    val coroutineScope = rememberCoroutineScope()

    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
        MaterialTheme(
            colorScheme = lightColorScheme(
                primary = Teal,
                secondary = Mint,
                background = Canvas,
                surface = CardWhite,
                onPrimary = Ink,
                onBackground = Ink,
                onSurface = Ink
            )
        ) {
            Scaffold(
                containerColor = Canvas,
                topBar = {
                    Header(
                        loggedIn = isLoggedIn,
                        onLogin = { showLogin = true },
                        onProfile = { selected = Screen.ACCOUNT }
                    )
                },
                bottomBar = {
                    NavigationBar(
                        containerColor = CardWhite,
                        contentColor = Ink,
                        tonalElevation = 8.dp
                    ) {
                        Screen.entries.forEach { screen ->
                            NavigationBarItem(
                                selected = selected == screen,
                                onClick = { selected = screen },
                                icon = { Icon(screen.icon, contentDescription = screen.title) },
                                label = { Text(screen.title, fontSize = 10.sp, fontWeight = FontWeight.SemiBold) },
                                colors = NavigationBarItemDefaults.colors(
                                    selectedIconColor = Teal,
                                    selectedTextColor = Teal,
                                    indicatorColor = Mint.copy(alpha = .22f),
                                    unselectedIconColor = Muted,
                                    unselectedTextColor = Muted
                                )
                            )
                        }
                    }
                }
            ) { padding ->
                Box(Modifier.fillMaxSize().padding(padding)) {
                    when (selected) {
                        Screen.HOME -> HomeScreen(isLoggedIn, onLogin = { showLogin = true }, onNavigate = { selected = it })
                        Screen.ACCOUNT -> AccountScreen(isLoggedIn, onLogin = { showLogin = true })
                        Screen.DEPOSIT -> TransactionScreen(
                            title = "إيداع USDT",
                            subtitle = "اختر الشبكة وأدخل بيانات عملية الإيداع.",
                            action = "إرسال طلب الإيداع",
                            deposit = true
                        )
                        Screen.WITHDRAW -> TransactionScreen(
                            title = "سحب USDT",
                            subtitle = "أدخل المبلغ وعنوان المحفظة لاستكمال طلب السحب.",
                            action = "إرسال طلب السحب",
                            deposit = false
                        )
                        Screen.SUPPORT -> SupportScreen()
                    }
                }
            }

            if (showLogin) {
                Dialog(onDismissRequest = { showLogin = false }) {
                    Surface(
                        shape = RoundedCornerShape(24.dp),
                        color = CardWhite,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(Modifier.padding(22.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
                            Text("تسجيل الدخول", fontSize = 23.sp, fontWeight = FontWeight.ExtraBold)
                            Text("ادخل إلى حسابك في VESTORA", color = Muted)
                            authError?.let { Text(it, color = Color(0xFFB3261E), fontSize = 12.sp) }
                            OutlinedTextField(
                                value = email, onValueChange = { email = it },
                                label = { Text("البريد الإلكتروني") },
                                singleLine = true, modifier = Modifier.fillMaxWidth(),
                                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email)
                            )
                            OutlinedTextField(
                                value = password, onValueChange = { password = it },
                                label = { Text("كلمة المرور") },
                                singleLine = true, modifier = Modifier.fillMaxWidth(),
                                visualTransformation = PasswordVisualTransformation()
                            )
                            Button(
                                onClick = {
                                    if (email.isBlank() || password.isBlank()) {
                                        authError = "أدخل البريد الإلكتروني وكلمة المرور."
                                    } else {
                                        coroutineScope.launch {
                                            authLoading = true
                                            authError = null
                                            try {
                                                withContext(Dispatchers.IO) { SupabaseAuth.signIn(email, password) }
                                                isLoggedIn = true
                                                showLogin = false
                                                selected = Screen.ACCOUNT
                                                password = ""
                                            } catch (error: Exception) {
                                                authError = when {
                                                    error.message?.contains("Invalid login credentials", true) == true -> "البريد الإلكتروني أو كلمة المرور غير صحيحة."
                                                    error.message?.contains("Email not confirmed", true) == true -> "يجب تأكيد بريدك الإلكتروني أولاً."
                                                    else -> error.message ?: "تعذر تسجيل الدخول. تحقق من اتصال الإنترنت."
                                                }
                                            } finally {
                                                authLoading = false
                                            }
                                        }
                                    }
                                },
                                enabled = !authLoading,
                                modifier = Modifier.fillMaxWidth().height(52.dp),
                                colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)
                            ) { Text(if (authLoading) "جارٍ تسجيل الدخول..." else "دخول", fontWeight = FontWeight.Bold) }
                            Text("تسجيل الدخول يتم عبر حساب VESTORA الموجود على Supabase.", color = Muted, fontSize = 12.sp)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Header(loggedIn: Boolean, onLogin: () -> Unit, onProfile: () -> Unit) {
    Row(
        modifier = Modifier.fillMaxWidth().statusBarsPadding().background(CardWhite).padding(horizontal = 18.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(9.dp)) {
            Box(
                Modifier.size(38.dp).background(Black, RoundedCornerShape(11.dp)),
                contentAlignment = Alignment.Center
            ) { Text("V", color = Mint, fontSize = 23.sp, fontWeight = FontWeight.Black) }
            Column {
                Text("VESTORA", fontSize = 18.sp, fontWeight = FontWeight.Black, letterSpacing = 1.5.sp)
                Text("INVEST SMART. GROW BEYOND.", fontSize = 8.sp, color = Muted, letterSpacing = .6.sp)
            }
        }
        if (loggedIn) {
            IconButton(onClick = onProfile) { Icon(Icons.Filled.AccountCircle, contentDescription = "الحساب", tint = Teal) }
        } else {
            Button(
                onClick = onLogin,
                shape = CircleShape,
                colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink),
                contentPadding = PaddingValues(horizontal = 20.dp, vertical = 9.dp)
            ) { Text("تسجيل الدخول", fontWeight = FontWeight.Bold, fontSize = 13.sp) }
        }
    }
}

@Composable
private fun HomeScreen(loggedIn: Boolean, onLogin: () -> Unit, onNavigate: (Screen) -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 16.dp, vertical = 18.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        if (loggedIn) {
            DarkBalanceCard(onDeposit = { onNavigate(Screen.DEPOSIT) }, onWithdraw = { onNavigate(Screen.WITHDRAW) })
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                MetricCard("أرباح الإحالات", "0.00 USDT", Modifier.weight(1f))
                MetricCard("عدد الإحالات", "0", Modifier.weight(1f))
            }
            SectionTitle("حسابك في VESTORA", "تابع رصيدك وعملياتك من مكان واحد.")
            FeatureCard(Icons.Filled.ShowChart, "لوحة الحساب", "تفاصيل الرصيد والنتائج وسجل النشاط.", "عرض الحساب") { onNavigate(Screen.ACCOUNT) }
        } else {
            Column(Modifier.padding(top = 14.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text("استثمر بذكاء", color = Teal, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                Text("نمو أوضح.\nومستقبل أوسع.", fontSize = 34.sp, lineHeight = 42.sp, fontWeight = FontWeight.Black, color = Ink)
                Text(
                    "تابع حسابك وطلباتك وإحالاتك من واجهة واحدة سهلة الاستخدام.",
                    color = Muted, fontSize = 15.sp, lineHeight = 25.sp
                )
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Button(
                        onClick = onLogin, modifier = Modifier.weight(1f).height(50.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)
                    ) { Text("ابدأ الآن", fontWeight = FontWeight.Bold) }
                    OutlinedButton(
                        onClick = { onNavigate(Screen.ACCOUNT) }, modifier = Modifier.weight(1f).height(50.dp),
                        border = androidx.compose.foundation.BorderStroke(1.dp, Black)
                    ) { Text("استكشف حسابك", color = Ink, fontWeight = FontWeight.Bold) }
                }
            }
            Row(
                Modifier.fillMaxWidth().background(Black, RoundedCornerShape(18.dp)).padding(18.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.Top
            ) {
                Text("✦", color = Mint, fontSize = 24.sp)
                Column {
                    Text("تجربة مالية منظمة", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                    Text("واجهة واضحة لمتابعة الرصيد والطلبات والإحالات، مع عرض تفاصيل حسابك.", color = Color(0xFFD8DDE4), fontSize = 13.sp, lineHeight = 21.sp)
                }
            }
            SectionTitle("كل ما تحتاجه في مكان واحد", "تنقّل بسهولة بين خدمات المنصة.")
            FeatureCard(Icons.Filled.ShowChart, "لوحة الحساب", "تابع رصيدك المتاح والمبالغ قيد التداول وسجل النشاط.", "عرض التفاصيل") { onNavigate(Screen.ACCOUNT) }
            FeatureCard(Icons.Filled.ArrowDownward, "طلبات الإيداع", "اعرض بيانات الشبكة وأرسل تفاصيل طلب الإيداع.", "إيداع USDT") { onNavigate(Screen.DEPOSIT) }
            FeatureCard(Icons.Filled.ArrowUpward, "طلبات السحب", "جهّز طلب السحب مع بيانات محفظتك.", "سحب USDT") { onNavigate(Screen.WITHDRAW) }
            SectionTitle("كيف تبدأ؟", "ثلاث خطوات بسيطة للتعرّف على المنصة.")
            StepCard("1", "أنشئ حسابك", "سجّل الدخول للوصول إلى لوحة حسابك.")
            StepCard("2", "تابع بياناتك", "راجع الرصيد والطلبات من لوحة الحساب.")
            StepCard("3", "تواصل معنا", "استخدم صفحة الدعم عند الحاجة.")
        }
        Spacer(Modifier.height(8.dp))
        Text("VESTORA  •  INVEST SMART. GROW BEYOND.", color = Muted, fontSize = 10.sp, modifier = Modifier.align(Alignment.CenterHorizontally))
    }
}

@Composable
private fun AccountScreen(loggedIn: Boolean, onLogin: () -> Unit) {
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        SectionTitle("لوحة الحساب", "نظرة عامة على رصيدك ونشاطك.")
        if (!loggedIn) {
            Surface(color = CardWhite, shape = RoundedCornerShape(18.dp)) {
                Column(Modifier.fillMaxWidth().padding(22.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Icon(Icons.Filled.Lock, contentDescription = null, tint = Teal, modifier = Modifier.size(34.dp))
                    Text("سجّل الدخول لعرض بيانات حسابك", fontWeight = FontWeight.Bold, fontSize = 17.sp)
                    Text("ستظهر هنا تفاصيل الرصيد والطلبات وسجل النشاط بعد ربط الحساب.", color = Muted, fontSize = 13.sp)
                    Button(onClick = onLogin, colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)) { Text("تسجيل الدخول") }
                }
            }
        } else {
            DarkBalanceCard()
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                MetricCard("الرصيد المتاح", "0.00 USDT", Modifier.weight(1f))
                MetricCard("قيد التداول", "0.00 USDT", Modifier.weight(1f))
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                MetricCard("طلبات الإيداع", "0", Modifier.weight(1f))
                MetricCard("طلبات السحب", "0", Modifier.weight(1f))
            }
            SectionTitle("النشاط الأخير", "سجل العمليات والنتائج.")
            Surface(color = CardWhite, shape = RoundedCornerShape(16.dp)) {
                Column(Modifier.fillMaxWidth().padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("لا توجد عمليات لعرضها حالياً", color = Muted, fontSize = 13.sp)
                }
            }
        }
    }
}

@Composable
private fun TransactionScreen(title: String, subtitle: String, action: String, deposit: Boolean) {
    var amount by remember { mutableStateOf("") }
    var wallet by remember { mutableStateOf("") }
    var network by remember { mutableStateOf("TRC20") }
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        SectionTitle(title, subtitle)
        Surface(color = CardWhite, shape = RoundedCornerShape(18.dp)) {
            Column(Modifier.fillMaxWidth().padding(18.dp), verticalArrangement = Arrangement.spacedBy(15.dp)) {
                Text("الشبكة", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                var expanded by remember { mutableStateOf(false) }
                Box {
                    OutlinedButton(onClick = { expanded = true }, modifier = Modifier.fillMaxWidth()) {
                        Text("USDT · $network", modifier = Modifier.weight(1f), color = Ink)
                        Text("⌄", color = Teal)
                    }
                    DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                        listOf("TRC20", "ERC20", "BEP20").forEach {
                            DropdownMenuItem(text = { Text("USDT · $it") }, onClick = { network = it; expanded = false })
                        }
                    }
                }
                if (deposit) {
                    Column(Modifier.fillMaxWidth().background(Black, RoundedCornerShape(14.dp)).padding(15.dp)) {
                        Text("عنوان المحفظة", color = Mint, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        Text("سيظهر عنوان الإيداع الرسمي بعد ربط التطبيق بالخادم.", color = Color.White, fontSize = 13.sp, lineHeight = 21.sp)
                    }
                }
                Text("المبلغ", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                OutlinedTextField(
                    value = amount, onValueChange = { amount = it },
                    modifier = Modifier.fillMaxWidth(), singleLine = true,
                    placeholder = { Text(if (deposit) "50" else "25") },
                    suffix = { Text("USDT", color = Teal, fontWeight = FontWeight.Bold) },
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
                )
                if (deposit) {
                    Text("رقم المعاملة (TxID)", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    OutlinedTextField(value = wallet, onValueChange = { wallet = it }, modifier = Modifier.fillMaxWidth(), singleLine = true, placeholder = { Text("Transaction hash / TxID") })
                } else {
                    Text("عنوان محفظة الاستلام", fontWeight = FontWeight.Bold, fontSize = 14.sp)
                    OutlinedTextField(value = wallet, onValueChange = { wallet = it }, modifier = Modifier.fillMaxWidth(), singleLine = true, placeholder = { Text("Wallet address") })
                }
                Text(
                    if (deposit) "تأكد من اختيار الشبكة الصحيحة قبل إرسال أي تحويل." else "تحقق من عنوان المحفظة والشبكة قبل تأكيد الطلب.",
                    color = Color(0xFF6A5311), fontSize = 12.sp,
                    modifier = Modifier.fillMaxWidth().background(Color(0xFFFFF6DD), RoundedCornerShape(12.dp)).padding(12.dp)
                )
                Button(
                    onClick = { }, modifier = Modifier.fillMaxWidth().height(52.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)
                ) { Text(action, fontWeight = FontWeight.Bold) }
                Text("واجهة تجريبية فقط، لم يتم تفعيل إرسال الطلبات بعد.", color = Muted, fontSize = 11.sp)
            }
        }
    }
}

@Composable
private fun SupportScreen() {
    var name by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var message by remember { mutableStateOf("") }
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        SectionTitle("الدعم والمساعدة", "أرسل استفسارك وسيظهر هنا نموذج التواصل.")
        Surface(color = CardWhite, shape = RoundedCornerShape(18.dp)) {
            Column(Modifier.fillMaxWidth().padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                OutlinedTextField(name, { name = it }, label = { Text("الاسم") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                OutlinedTextField(email, { email = it }, label = { Text("البريد الإلكتروني") }, modifier = Modifier.fillMaxWidth(), singleLine = true)
                OutlinedTextField(message, { message = it }, label = { Text("رسالتك") }, modifier = Modifier.fillMaxWidth(), minLines = 4)
                Button(onClick = { }, modifier = Modifier.fillMaxWidth().height(50.dp), colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)) {
                    Text("إرسال الرسالة", fontWeight = FontWeight.Bold)
                }
                Text("الإرسال غير مفعّل في النسخة التجريبية.", color = Muted, fontSize = 11.sp)
            }
        }
    }
}

@Composable
private fun DarkBalanceCard(onDeposit: (() -> Unit)? = null, onWithdraw: (() -> Unit)? = null) {
    Column(
        Modifier.fillMaxWidth().background(Black, RoundedCornerShape(20.dp)).padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(15.dp)
    ) {
        Text("إجمالي قيمة الحساب", color = Mint, fontSize = 13.sp, fontWeight = FontWeight.Bold)
        Text("0.00 USDT", color = Color.White, fontSize = 31.sp, fontWeight = FontWeight.Black)
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            Column(Modifier.weight(1f)) {
                Text("الرصيد المتاح", color = Color(0xFFB8C0CA), fontSize = 12.sp)
                Text("0.00 USDT", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
            }
            Column(Modifier.weight(1f)) {
                Text("قيد التداول", color = Color(0xFFB8C0CA), fontSize = 12.sp)
                Text("0.00 USDT", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
            }
        }
        if (onDeposit != null && onWithdraw != null) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Button(onClick = onDeposit, modifier = Modifier.weight(1f), colors = ButtonDefaults.buttonColors(containerColor = Mint, contentColor = Ink)) { Text("إيداع", fontWeight = FontWeight.Bold) }
                OutlinedButton(onClick = onWithdraw, modifier = Modifier.weight(1f), border = androidx.compose.foundation.BorderStroke(1.dp, Color.White)) { Text("سحب", color = Color.White, fontWeight = FontWeight.Bold) }
            }
        }
    }
}

@Composable
private fun MetricCard(label: String, value: String, modifier: Modifier = Modifier) {
    Surface(modifier = modifier, color = CardWhite, shape = RoundedCornerShape(16.dp)) {
        Column(Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(5.dp)) {
            Text(label, color = Muted, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
            Text(value, color = Ink, fontSize = 19.sp, fontWeight = FontWeight.ExtraBold)
        }
    }
}

@Composable
private fun SectionTitle(title: String, subtitle: String) {
    Column(verticalArrangement = Arrangement.spacedBy(5.dp)) {
        Text(title, fontSize = 23.sp, fontWeight = FontWeight.ExtraBold, color = Ink)
        Text(subtitle, fontSize = 13.sp, color = Muted, lineHeight = 21.sp)
    }
}

@Composable
private fun FeatureCard(icon: ImageVector, title: String, description: String, action: String, onClick: () -> Unit) {
    Surface(color = CardWhite, shape = RoundedCornerShape(16.dp), modifier = Modifier.fillMaxWidth()) {
        Column(Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Box(Modifier.size(42.dp).border(1.5.dp, Mint, RoundedCornerShape(12.dp)), contentAlignment = Alignment.Center) {
                Icon(icon, contentDescription = null, tint = Teal)
            }
            Text(title, fontSize = 17.sp, fontWeight = FontWeight.Bold)
            Text(description, color = Muted, fontSize = 13.sp, lineHeight = 21.sp)
            TextButton(onClick = onClick, contentPadding = PaddingValues(0.dp)) { Text(action, color = Teal, fontWeight = FontWeight.Bold) }
        }
    }
}

@Composable
private fun StepCard(number: String, title: String, body: String) {
    Surface(color = CardWhite, shape = RoundedCornerShape(16.dp)) {
        Row(Modifier.fillMaxWidth().padding(17.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(13.dp)) {
            Box(Modifier.size(36.dp).background(Black, CircleShape), contentAlignment = Alignment.Center) {
                Text(number, color = Mint, fontWeight = FontWeight.ExtraBold)
            }
            Column {
                Text(title, fontWeight = FontWeight.Bold)
                Text(body, color = Muted, fontSize = 12.sp)
            }
        }
    }
}
