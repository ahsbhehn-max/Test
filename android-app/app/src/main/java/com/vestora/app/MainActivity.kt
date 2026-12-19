package com.vestora.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private val Ink = Color(0xFF101820)
private val Mint = Color(0xFF26B99A)
private val Canvas = Color(0xFFF3F6F7)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = android.graphics.Color.rgb(243,246,247)
        window.navigationBarColor = android.graphics.Color.rgb(243,246,247)
        window.decorView.systemUiVisibility = android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR or android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
        setContent { VestoraApp() }
    }
}

@Composable
private fun VestoraApp() {
    val scope = rememberCoroutineScope()
    var session by remember { mutableStateOf(SupabaseAuth.currentSession()) }
    var page by remember { mutableStateOf("home") }
    var busy by remember { mutableStateOf(false) }
    var message by remember { mutableStateOf("") }
    var email by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var signup by remember { mutableStateOf(false) }
    var balance by remember { mutableStateOf("—") }
    var deposits by remember { mutableStateOf("0") }
    var withdrawals by remember { mutableStateOf("0") }
    var referral by remember { mutableStateOf("—") }
    var amount by remember { mutableStateOf("") }
    var network by remember { mutableStateOf("TRC20") }
    var wallet by remember { mutableStateOf("") }
    var txHash by remember { mutableStateOf("") }
    var supportName by remember { mutableStateOf("") }
    var supportEmail by remember { mutableStateOf("") }
    var supportMessage by remember { mutableStateOf("") }

    fun runTask(task: suspend () -> String) {
        if (busy) return
        busy = true; message = ""
        scope.launch {
            try { message = withContext(Dispatchers.IO) { task() } }
            catch (e: Exception) { message = e.message ?: "حدث خطأ غير متوقع" }
            finally { busy = false }
        }
    }

    fun refresh() {
        runTask {
            val d = VestoraApi.dashboard()
            balance = d.optString("balance","0")
            deposits = d.optString("deposits","0")
            withdrawals = d.optString("withdrawals","0")
            referral = d.optString("referral","—")
            "تم تحديث بيانات الحساب"
        }
    }

    MaterialTheme(colorScheme = lightColorScheme(primary=Mint, background=Canvas, surface=Color.White)) {
        Scaffold(containerColor=Canvas, topBar={
            Row(Modifier.fillMaxWidth().background(Color.White).padding(horizontal=20.dp, vertical=16.dp), verticalAlignment=Alignment.CenterVertically) {
                Text("V", color=Mint, fontSize=30.sp, fontWeight=FontWeight.Black)
                Spacer(Modifier.width(8.dp))
                Text("VESTORA", color=Ink, fontSize=21.sp, fontWeight=FontWeight.ExtraBold)
                Spacer(Modifier.weight(1f))
                if (session != null) TextButton(onClick={
                    runTask { SupabaseAuth.signOut(); session=null; page="home"; "تم تسجيل الخروج" }
                }) { Text("خروج", color=Ink) }
            }
        }, bottomBar={
            NavigationBar(containerColor=Color.White) {
                listOf("home" to "الرئيسية","dashboard" to "حسابي","deposit" to "إيداع","withdraw" to "سحب","support" to "الدعم").forEach { (key,label) ->
                    NavigationBarItem(selected=page==key,onClick={page=key;if(key=="dashboard"&&session!=null) refresh()},icon={Icon(
                        when(key){"home"->Icons.Default.Home;"dashboard"->Icons.Default.AccountCircle;"deposit"->Icons.Default.ArrowDownward;"withdraw"->Icons.Default.ArrowUpward;else->Icons.Default.SupportAgent},contentDescription=label
                    )},label={Text(label,maxLines=1)})
                }
            }
        }) { padding ->
            LazyColumn(Modifier.fillMaxSize().padding(padding).padding(horizontal=18.dp), contentPadding=PaddingValues(vertical=18.dp), verticalArrangement=Arrangement.spacedBy(14.dp)) {
                item {
                    when(page) {
                        "home" -> {
                            CardBlock {
                                Text("منصة VESTORA", color=Mint, fontWeight=FontWeight.Bold)
                                Text("إدارة حسابك واستثماراتك من تطبيق أندرويد", color=Ink, fontSize=24.sp, fontWeight=FontWeight.Bold)
                                Text("واجهة أصلية مصممة لتعمل مع حسابك الحالي على VESTORA.", color=Color.Gray)
                                if(session==null) Button(onClick={page="auth"},modifier=Modifier.fillMaxWidth()) { Text("تسجيل الدخول / إنشاء حساب") }
                                else Button(onClick={page="dashboard";refresh()},modifier=Modifier.fillMaxWidth()) { Text("فتح لوحة الحساب") }
                            }
                            CardBlock {
                                Text("خدمات المنصة",fontWeight=FontWeight.Bold,color=Ink)
                                Text("الإيداع • السحب • التداول • الإحالات • الدعم",color=Color.Gray)
                            }
                        }
                        "auth" -> {
                            CardBlock {
                                Text(if(signup)"إنشاء حساب جديد" else "تسجيل الدخول",fontSize=22.sp,fontWeight=FontWeight.Bold,color=Ink)
                                Field("البريد الإلكتروني",email,{email=it})
                                Field("كلمة المرور",password,{password=it},secret=true)
                                Button(enabled=!busy,onClick={runTask {
                                    val s=if(signup) SupabaseAuth.signUp(email,password) else SupabaseAuth.signIn(email,password)
                                    session=s; page="dashboard"; "تم تسجيل الدخول بنجاح"
                                }},modifier=Modifier.fillMaxWidth()) { Text(if(busy)"يرجى الانتظار..." else if(signup)"إنشاء الحساب" else "دخول") }
                                TextButton(onClick={signup=!signup}) { Text(if(signup)"لدي حساب، تسجيل الدخول" else "إنشاء حساب جديد") }
                            }
                        }
                        "dashboard" -> {
                            if(session==null) { CardBlock { Text("سجّل الدخول لعرض حسابك"); Button(onClick={page="auth"}){Text("تسجيل الدخول")} } }
                            else {
                                CardBlock {
                                    Text("الرصيد المتاح",color=Color.Gray)
                                    Text("$balance USDT",fontSize=32.sp,fontWeight=FontWeight.Bold,color=Ink)
                                    Button(onClick={refresh()},enabled=!busy){Text("تحديث البيانات")}
                                }
                                Row(horizontalArrangement=Arrangement.spacedBy(10.dp)) {
                                    StatCard("الإيداعات",deposits,Modifier.weight(1f))
                                    StatCard("السحوبات",withdrawals,Modifier.weight(1f))
                                }
                                CardBlock { Text("رابط / رمز الإحالة",fontWeight=FontWeight.Bold); Text(referral,color=Mint) }
                            }
                        }
                        "deposit" -> {
                            CardBlock {
                                Text("طلب إيداع USDT",fontSize=22.sp,fontWeight=FontWeight.Bold,color=Ink)
                                Text("أدخل المبلغ والشبكة ورقم المعاملة بعد إرسال التحويل.",color=Color.Gray)
                                Field("المبلغ (الحد الأدنى حسب الموقع)",amount,{amount=it},keyboard=KeyboardType.Decimal)
                                NetworkPicker(network){network=it}
                                Field("Transaction Hash / TxID",txHash,{txHash=it})
                                Button(enabled=session!=null&&!busy,onClick={runTask { VestoraApi.submitDeposit(amount,network,txHash);amount="";txHash="";"تم إرسال طلب الإيداع للمراجعة" }},modifier=Modifier.fillMaxWidth()){Text("إرسال طلب الإيداع")}
                                if(session==null) Text("سجّل الدخول أولاً",color=Color.Red)
                            }
                        }
                        "withdraw" -> {
                            CardBlock {
                                Text("طلب سحب USDT",fontSize=22.sp,fontWeight=FontWeight.Bold,color=Ink)
                                Field("المبلغ (الحد الأدنى 25 USDT)",amount,{amount=it},keyboard=KeyboardType.Decimal)
                                NetworkPicker(network){network=it}
                                Field("عنوان المحفظة",wallet,{wallet=it})
                                Button(enabled=session!=null&&!busy,onClick={runTask { VestoraApi.submitWithdrawal(amount,network,wallet);amount="";wallet="";"تم إرسال طلب السحب" }},modifier=Modifier.fillMaxWidth()){Text("إرسال طلب السحب")}
                                if(session==null) Text("سجّل الدخول أولاً",color=Color.Red)
                            }
                        }
                        "support" -> {
                            CardBlock {
                                Text("الدعم الفني",fontSize=22.sp,fontWeight=FontWeight.Bold,color=Ink)
                                Field("الاسم",supportName,{supportName=it})
                                Field("البريد الإلكتروني",supportEmail,{supportEmail=it})
                                Field("رسالتك",supportMessage,{supportMessage=it},single=true)
                                Button(enabled=!busy,onClick={runTask { VestoraApi.submitSupport(supportName,supportEmail,supportMessage);supportMessage="";"تم إرسال رسالتك للدعم" }},modifier=Modifier.fillMaxWidth()){Text("إرسال")}
                            }
                        }
                    }
                }
                if(message.isNotBlank()) item { Text(message,color=if(message.contains("خطأ")||message.contains("تعذر")) Color.Red else Mint) }
            }
        }
    }
}

@Composable private fun CardBlock(content:@Composable ColumnScope.()->Unit) {
    Card(shape=RoundedCornerShape(22.dp),colors=CardDefaults.cardColors(containerColor=Color.White),elevation=CardDefaults.cardElevation(1.dp),modifier=Modifier.fillMaxWidth()) {
        Column(Modifier.padding(18.dp),verticalArrangement=Arrangement.spacedBy(12.dp),content=content)
    }
}
@Composable private fun Field(label:String,value:String,onChange:(String)->Unit,secret:Boolean=false,single:Boolean=false,keyboard:KeyboardType=KeyboardType.Text) {
    OutlinedTextField(value=value,onValueChange=onChange,label={Text(label)},modifier=Modifier.fillMaxWidth(),singleLine=!single,visualTransformation=if(secret)PasswordVisualTransformation() else VisualTransformation.None,keyboardOptions=KeyboardOptions(keyboardType=if(secret)KeyboardType.Password else keyboard),shape=RoundedCornerShape(14.dp))
}
@Composable private fun StatCard(label:String,value:String,modifier:Modifier=Modifier) {
    Card(modifier=modifier,colors=CardDefaults.cardColors(containerColor=Color.White),shape=RoundedCornerShape(18.dp)) {
        Column(Modifier.padding(16.dp)) { Text(label,color=Color.Gray); Text(value,fontSize=23.sp,fontWeight=FontWeight.Bold,color=Ink) }
    }
}
@Composable private fun NetworkPicker(value:String,onChange:(String)->Unit) {
    Row(horizontalArrangement=Arrangement.spacedBy(6.dp)) { listOf("TRC20","ERC20","BEP20").forEach { n ->
        FilterChip(selected=value==n,onClick={onChange(n)},label={Text(n)})
    } }
}
