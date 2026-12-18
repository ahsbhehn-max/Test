/* VESTORA v3 - Supabase-backed account/request portal. Public publishable key only. */
'use strict';

const SUPABASE_URL = 'https://uoslxmdeqfbhzmzucijw.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_tsE2tjMu3hfp5yNb0kRoEg_4FKkhAZj';
const FINANCIAL_OPERATIONS_ENABLED = false;
const WALLETS = Object.freeze({});
const PLANS = Object.freeze([
  { id: 'starter', name: 'STARTER', min: 50, max: 200, maxExclusive: true, rank: 1 },
  { id: 'pro', name: 'PRO', min: 200, max: 500, maxExclusive: true, rank: 2 },
  { id: 'elite', name: 'ELITE', min: 500, max: null, rank: 3 }
]);

const I18N = {
  ar: {
    navHome:'الرئيسية',navPlans:'الخطط',navCalculator:'الحاسبة',navDashboard:'حسابي',navDeposit:'إيداع',navWithdraw:'سحب',navAdmin:'الإدارة',languageLabel:'اللغة',login:'تسجيل الدخول',logout:'تسجيل الخروج',createAccount:'إنشاء حساب',
    heroEyebrow:'منصة متابعة الحسابات والأصول الرقمية',heroTitle:'استثمر بوعي. وانطلق أبعد.',heroText:'تابع حسابك وطلباتك، واستكشف أمثلة حسابية واضحة قبل اتخاذ أي قرار مالي.',explorePlans:'استعراض المستويات',openCalculator:'افتح الحاسبة',noticeTitle:'تنبيه مهم',noticeText:'المستويات والحاسبة أدوات توضيحية فقط وليست عرضًا استثماريًا أو وعدًا بالربح. لا ترسل أموالًا قبل التحقق من الترخيص والجهة وشروط الخدمة.',overview:'نظرة عامة',accountLevels:'مستويات الحساب',levelsSub:'اختر المستوى بحسب نطاق المبلغ، ثم استخدم الحاسبة لمحاكاة سيناريو افتراضي.',viewAll:'عرض جميع المستويات ←',
    featureOneTitle:'متابعة واضحة',featureOneText:'اعرف حالة طلبات الإيداع والسحب وسجل حركات حسابك.',featureTwoTitle:'حسابات مفهومة',featureTwoText:'غيّر المبلغ والنسبة الافتراضية والمدة وشاهد طريقة احتساب النتيجة.',featureThreeTitle:'مراجعة بشرية',featureThreeText:'لا يُعتمد طلب الإيداع أو السحب تلقائيًا؛ تتم مراجعته من الإدارة.',
    plansEyebrow:'مستويات الحساب',plansTitle:'اختر مستوى الحساب',plansIntro:'ثلاثة مستويات حسابية بمدة افتراضية قدرها 7 أيام. النسب المعروضة افتراضات حسابية وليست عوائد مضمونة.',plansNoteTitle:'كيف أختار المستوى؟',plansNoteText:'تُحدد الخطة حسب مبلغ الإدخال. النسب اليومية مرتفعة ومحفوفة بالمخاطر ولا تمثل وعدًا بتحقيق أرباح أو صرفها.',levelLabel:'نطاق المبلغ',minLabel:'الحد الأدنى',maxLabel:'الحد الأعلى',presetPeriod:'النسبة اليومية' ,daysUnit:'يوم',useLevel:'استخدم هذا المستوى',unlimited:'مفتوح',lessThan:'أقل من',
    calcEyebrow:'حاسبة الخطط',calcTitle:'حاسبة سيناريو افتراضي',calcIntro:'أدخل المبلغ ونسبة سنوية افتراضية ومدة المحاكاة. النتيجة رياضية فقط ولا تمثل أرباحاً فعلية.',calcPlanLabel:'الخطة المحددة تلقائيًا',calcAmountLabel:'مبلغ الاشتراك',calcRateLabel:'النسبة السنوية الافتراضية',calcDaysLabel:'مدة المحاكاة',calcHint:'أدخل نسبة افتراضية بنفسك. الحساب خطي وبسيط، ولا يتنبأ بالسوق أو يثبت وجود أرباح أو إمكانية صرفها.',resultsEyebrow:'نتيجة حسابية افتراضية',resultsTitle:'ملخص الخطة',dailyChange:'الربح اليومي الافتراضي',weeklyChange:'ربح 7 أيام',periodChange:'إجمالي الربح',endingValue:'الإجمالي بعد 7 أيام',calcFormula:'الحساب الافتراضي = المبلغ × النسبة السنوية × عدد الأيام ÷ 365. لا تمثل النتيجة عائداً فعلياً أو وعداً بالربح.',customLevel:'أدخل مبلغًا لتحديد الخطة',referralTitle:'برنامج الإحالة',referralIntro:'شارك رابطك الشخصي. تُحسب العمولات من الأرباح الفعلية التي تم التحقق منها فقط.',referralLink:'رابط الإحالة الخاص بك',copyReferral:'نسخ الرابط',referralLevel1:'المستوى الأول · إحالات مباشرة',referralLevel2:'المستوى الثاني',referralLevel3:'المستوى الثالث',referralCommission:'نسبة العمولة',referralEarnings:'عمولات الإحالة المسجلة',referralNote:'لا تُدفع عمولات الإحالة من الإيداعات أو نتائج الحاسبة الافتراضية. تُسجل فقط بعد اعتماد الإدارة لربح فعلي.',
    accountEyebrow:'منطقة الحساب',dashboardTitle:'لوحة حسابك',loginRequired:'سجّل الدخول لعرض بيانات حسابك.',availableBalance:'الرصيد المتاح',balanceCaption:'الرصيد الدفتري بعد حجز طلبات السحب المعلقة',depositRequests:'طلبات الإيداع',withdrawRequests:'طلبات السحب',requestsCaption:'جميع الحالات',accountActivity:'نشاط الحساب',recentRequests:'أحدث الطلبات',dateCol:'التاريخ',typeCol:'النوع',amountCol:'المبلغ',statusCol:'الحالة',emptyRequests:'لا توجد طلبات حتى الآن.',
    depositEyebrow:'إضافة رصيد',depositTitle:'طلب إيداع USDT',depositIntro:'اختر الشبكة بعناية، وتأكد أن شبكة التحويل تطابق الشبكة المختارة هنا تمامًا.',networkLabel:'شبكة التحويل',depositAddress:'عنوان الاستقبال',copyAddress:'نسخ العنوان',amountLabel:'المبلغ',txHashLabel:'رقم المعاملة (TxID / Hash)',depositWarningTitle:'قبل التحويل',depositWarningText:'تحقق من العنوان والشبكة بنفسك. إرسال الطلب أو إدخال رقم المعاملة لا يعني وصول الأموال. لن يضاف الرصيد قبل التحقق المستقل من المعاملة واعتماد الإدارة.',sendDeposit:'إرسال طلب الإيداع',
    withdrawEyebrow:'إرسال رصيد',withdrawTitle:'طلب سحب USDT',withdrawIntro:'أدخل المبلغ وعنوان محفظتك، ثم اختر شبكة الاستلام المطابقة لعنوانك.',withdrawWalletLabel:'عنوان محفظة الاستلام',withdrawWarningTitle:'مراجعة السحب',withdrawWarningText:'المدة التقديرية لمعالجة طلب السحب من ساعة إلى ساعتين بعد تأكيده. قد تختلف المدة حسب ظروف المعالجة، ولا يُعد الطلب مدفوعًا إلا بعد تنفيذ التحويل فعليًا.',sendWithdrawal:'إرسال طلب السحب',
    adminEyebrow:'إدارة المنصة',adminTitle:'لوحة الإدارة',adminIntro:'راجع الطلبات يدويًا. اعتماد الإيداع يضيفه إلى سجل الرصيد مرة واحدة، وتحديد السحب كمدفوع يخصم قيمته من السجل.',pendingDeposits:'إيداعات معلّقة',pendingWithdrawals:'سحوبات معلّقة',totalRequests:'إجمالي الطلبات',adminReview:'مراجعة يدوية',depositRequestsTitle:'طلبات الإيداع',withdrawRequestsTitle:'طلبات السحب',refresh:'تحديث',userCol:'معرّف المستخدم',networkCol:'الشبكة',walletCol:'عنوان الاستلام',actionCol:'الإجراء',approve:'اعتماد',reject:'رفض',markPaid:'تم التحويل',
    footerText:'VESTORA أداة متابعة وطلبات. لا يوجد عائد مضمون. تحقّق من التراخيص والمتطلبات القانونية والأمنية قبل استقبال أو تحويل أموال حقيقية.',authIntro:'استخدم بريدك الإلكتروني وكلمة المرور للدخول إلى حسابك.',emailLabel:'البريد الإلكتروني',passwordLabel:'كلمة المرور (8 أحرف على الأقل)',nameLabel:'الاسم الكامل',
    statusPending:'قيد المراجعة',statusApproved:'تم الاعتماد',statusRejected:'مرفوض',statusPaid:'تم التحويل',typeDeposit:'إيداع',typeWithdrawal:'سحب',
    msgLoginFirst:'سجّل الدخول أولًا لإرسال الطلب.',msgAuthFields:'أدخل بريدًا إلكترونيًا صحيحًا وكلمة مرور من 8 أحرف على الأقل.',msgInvalidAmount:'أدخل مبلغًا صحيحًا أكبر من صفر.',msgInvalidTx:'أدخل رقم المعاملة (TxID) بشكل صحيح.',msgInvalidAddress:'عنوان المحفظة لا يطابق صيغة الشبكة المختارة.',msgSentDeposit:'تم إرسال طلب الإيداع للمراجعة. لم يُضف الرصيد بعد.',msgSentWithdrawal:'تم إرسال طلب السحب وحجز المبلغ المتاح مؤقتًا.',msgCopied:'تم نسخ العنوان. تأكد من الشبكة قبل التحويل.',msgCopyManual:'تعذر النسخ تلقائيًا. اضغط مطولًا على العنوان لنسخه.',msgAdminOnly:'هذه الصفحة مخصصة للإدارة فقط.',msgNeedLogin:'سجّل الدخول أولًا لفتح هذه الصفحة.',msgSignupConfirm:'تم إنشاء الحساب. قد تحتاج إلى تأكيد بريدك الإلكتروني قبل تسجيل الدخول.',msgLoginSuccess:'تم تسجيل الدخول بنجاح.',msgLogout:'تم تسجيل الخروج.',msgNoSession:'لا توجد جلسة دخول نشطة.',msgDbSetup:'بعض وظائف قاعدة البيانات لم تُجهّز بعد. نفّذ ملف supabase_functions.sql من الحزمة.',msgNetwork:'تعذر الاتصال بالخادم. تحقق من الإنترنت وحاول مجددًا.',msgSaved:'تم تحديث الطلب بنجاح.',msgConfirmApprove:'هل تحققت من وصول الإيداع على الشبكة الصحيحة وتريد اعتماده؟',msgConfirmPaid:'هل أرسلت USDT فعلًا إلى عنوان العميل وتريد تسجيل السحب كمدفوع؟',msgConfirmReject:'هل تريد رفض هذا الطلب؟',msgNoData:'لا توجد بيانات لعرضها.',msgAccountError:'تعذر تحميل بيانات الحساب.',
    financialPaused:'الإيداع والسحب متوقفان مؤقتاً لحين اكتمال التحقق القانوني والتقني. لا ترسل أموالاً إلى أي عنوان محفوظ سابقاً.',msgFinancialPaused:'عمليات الإيداع والسحب متوقفة مؤقتاً. لا تحوّل أي أموال.',networkTRC:'شبكة TRON · TRC20',networkERC:'شبكة Ethereum · ERC20',networkBEP:'شبكة BNB Smart Chain · BEP20',close:'إغلاق',loading:'جارٍ التنفيذ…'
  },
  en: {
    navHome:'Home',navPlans:'Levels',navCalculator:'Calculator',navDashboard:'My account',navDeposit:'Deposit',navWithdraw:'Withdraw',navAdmin:'Admin',languageLabel:'Language',login:'Log in',logout:'Log out',createAccount:'Create account',
    heroEyebrow:'ACCOUNT AND DIGITAL ASSET TRACKING',heroTitle:'Invest with clarity. Move beyond.',heroText:'Track your account and requests, and explore clear example calculations before making a financial decision.',explorePlans:'Explore levels',openCalculator:'Open calculator',noticeTitle:'Important notice',noticeText:'Levels and calculator are illustrative tools only. They are not an investment offer or a promise of profit. Verify licensing, the operator and service terms before sending funds.',overview:'OVERVIEW',accountLevels:'Account levels',levelsSub:'Choose a level by amount range, then use the calculator to model a hypothetical scenario.',viewAll:'View all levels →',
    featureOneTitle:'Clear tracking',featureOneText:'See deposit and withdrawal request statuses and your account activity.',featureTwoTitle:'Understandable calculations',featureTwoText:'Change the amount, hypothetical rate and duration to see how the result is calculated.',featureThreeTitle:'Human review',featureThreeText:'Deposit and withdrawal requests are reviewed by an administrator, not approved automatically.',
    plansEyebrow:'ACCOUNT LEVELS',plansTitle:'Choose an account level',plansIntro:'Three calculation tiers with a 7-day illustrative duration. Displayed rates are hypothetical and are not guaranteed returns.',plansNoteTitle:'How should I choose?',plansNoteText:'The plan is selected from the entered amount. These high daily rates are risky assumptions, not a promise of profit or payment.',levelLabel:'Amount range',minLabel:'Minimum',maxLabel:'Maximum',presetPeriod:'Daily rate',daysUnit:'days',useLevel:'Use this level',unlimited:'No limit',lessThan:'Less than',
    calcEyebrow:'PLAN CALCULATOR',calcTitle:'Hypothetical scenario calculator',calcIntro:'Enter an amount, a hypothetical annual rate and a simulation period. The result is mathematical only, not actual profit.',calcPlanLabel:'Automatically selected plan',calcAmountLabel:'Subscription amount',calcRateLabel:'Hypothetical annual rate',calcDaysLabel:'Simulation period',calcHint:'Enter your own hypothetical rate. This is a simple calculation, not a market forecast or evidence of actual or payable profit.',resultsEyebrow:'HYPOTHETICAL CALCULATION',resultsTitle:'Plan summary',dailyChange:'Illustrative daily profit',weeklyChange:'7-day profit',periodChange:'Total profit',endingValue:'Total after 7 days',calcFormula:'Hypothetical estimate = amount × annual rate × days ÷ 365. This is not an actual return or a promise of profit.',customLevel:'Enter amount to select a plan',referralTitle:'Referral program',referralIntro:'Share your personal link. Commissions are calculated only on actual, verified profits.',referralLink:'Your referral link',copyReferral:'Copy link',referralLevel1:'Level 1 · Direct referrals',referralLevel2:'Level 2',referralLevel3:'Level 3',referralCommission:'Commission rate',referralEarnings:'Recorded referral commissions',referralNote:'Referral commissions are not paid from deposits or hypothetical calculator results. They are recorded only after an administrator confirms a real profit.',
    accountEyebrow:'ACCOUNT AREA',dashboardTitle:'Your dashboard',loginRequired:'Log in to view your account information.',availableBalance:'Available balance',balanceCaption:'Ledger balance after reserving pending withdrawals',depositRequests:'Deposit requests',withdrawRequests:'Withdrawal requests',requestsCaption:'All statuses',accountActivity:'ACCOUNT ACTIVITY',recentRequests:'Recent requests',dateCol:'Date',typeCol:'Type',amountCol:'Amount',statusCol:'Status',emptyRequests:'No requests yet.',
    depositEyebrow:'ADD FUNDS',depositTitle:'USDT deposit request',depositIntro:'Choose the network carefully. The transfer network must exactly match the network selected here.',networkLabel:'Transfer network',depositAddress:'Receiving address',copyAddress:'Copy address',amountLabel:'Amount',txHashLabel:'Transaction ID (TxID / Hash)',depositWarningTitle:'Before transferring',depositWarningText:'Verify the address and network independently. Submitting a request or entering a transaction ID does not confirm receipt. Funds are not credited until the transaction is independently verified and approved by an administrator.',sendDeposit:'Submit deposit request',
    withdrawEyebrow:'SEND FUNDS',withdrawTitle:'USDT withdrawal request',withdrawIntro:'Enter the amount and your wallet address, then choose the network that matches your receiving address.',withdrawWalletLabel:'Receiving wallet address',withdrawWarningTitle:'Withdrawal review',withdrawWarningText:'Estimated withdrawal processing time is 1–2 hours after confirmation. Timing may vary, and a request is not paid until the transfer has actually been sent.',sendWithdrawal:'Submit withdrawal request',
    adminEyebrow:'PLATFORM ADMINISTRATION',adminTitle:'Admin dashboard',adminIntro:'Review requests manually. Approving a deposit credits the ledger once. Marking a withdrawal as paid debits the ledger.',pendingDeposits:'Pending deposits',pendingWithdrawals:'Pending withdrawals',totalRequests:'Total requests',adminReview:'MANUAL REVIEW',depositRequestsTitle:'Deposit requests',withdrawRequestsTitle:'Withdrawal requests',refresh:'Refresh',userCol:'User ID',networkCol:'Network',walletCol:'Receiving address',actionCol:'Action',approve:'Approve',reject:'Reject',markPaid:'Mark as paid',
    footerText:'VESTORA is a request-tracking tool. No return is guaranteed. Verify licensing and legal and security requirements before accepting or transferring real funds.',authIntro:'Use your email address and password to access your account.',emailLabel:'Email address',passwordLabel:'Password (at least 8 characters)',nameLabel:'Full name',
    statusPending:'Pending review',statusApproved:'Approved',statusRejected:'Rejected',statusPaid:'Paid',typeDeposit:'Deposit',typeWithdrawal:'Withdrawal',
    msgLoginFirst:'Log in first to submit a request.',msgAuthFields:'Enter a valid email and a password of at least 8 characters.',msgInvalidAmount:'Enter a valid amount greater than zero.',msgInvalidTx:'Enter a valid transaction ID (TxID).',msgInvalidAddress:'The wallet address format does not match the selected network.',msgSentDeposit:'Deposit request submitted for review. No balance has been credited.',msgSentWithdrawal:'Withdrawal request submitted and available funds temporarily reserved.',msgCopied:'Address copied. Check the network before transferring.',msgCopyManual:'Automatic copying failed. Long-press the address to copy it.',msgAdminOnly:'This page is restricted to administrators.',msgNeedLogin:'Log in first to open this page.',msgSignupConfirm:'Account created. You may need to confirm your email before logging in.',msgLoginSuccess:'You are now logged in.',msgLogout:'You have been logged out.',msgNoSession:'There is no active login session.',msgDbSetup:'Some database functions are not set up yet. Run supabase_functions.sql from the package.',msgNetwork:'Could not connect to the server. Check your internet connection and try again.',msgSaved:'Request updated successfully.',msgConfirmApprove:'Have you independently verified receipt of this deposit on the correct network and do you want to approve it?',msgConfirmPaid:'Have you actually sent USDT to the customer address and do you want to mark this withdrawal as paid?',msgConfirmReject:'Do you want to reject this request?',msgNoData:'There is no data to display.',msgAccountError:'Could not load account data.',
    financialPaused:'Deposits and withdrawals are temporarily paused pending legal and technical verification. Do not send funds to any previously displayed address.',msgFinancialPaused:'Deposits and withdrawals are temporarily paused. Do not transfer funds.',networkTRC:'TRON network · TRC20',networkERC:'Ethereum network · ERC20',networkBEP:'BNB Smart Chain · BEP20',close:'Close',loading:'Processing…'
  },
  fr: {
    navHome:'Accueil',navPlans:'Niveaux',navCalculator:'Calculatrice',navDashboard:'Mon compte',navDeposit:'Dépôt',navWithdraw:'Retrait',navAdmin:'Admin',languageLabel:'Langue',login:'Connexion',logout:'Déconnexion',createAccount:'Créer un compte',
    heroEyebrow:'SUIVI DU COMPTE ET DES ACTIFS NUMÉRIQUES',heroTitle:'Investissez avec clarté. Allez plus loin.',heroText:'Suivez votre compte et vos demandes, et consultez des exemples de calcul avant toute décision financière.',explorePlans:'Voir les niveaux',openCalculator:'Ouvrir la calculatrice',noticeTitle:'Avis important',noticeText:'Les niveaux et la calculatrice sont uniquement illustratifs. Ils ne constituent ni une offre d’investissement ni une promesse de gain. Vérifiez les licences, l’opérateur et les conditions avant tout transfert.',overview:'APERÇU',accountLevels:'Niveaux de compte',levelsSub:'Choisissez un niveau selon le montant, puis utilisez la calculatrice pour simuler un scénario hypothétique.',viewAll:'Voir tous les niveaux →',
    featureOneTitle:'Suivi clair',featureOneText:'Consultez le statut des dépôts, des retraits et l’activité de votre compte.',featureTwoTitle:'Calculs compréhensibles',featureTwoText:'Modifiez le montant, le taux hypothétique et la durée pour comprendre le calcul.',featureThreeTitle:'Vérification humaine',featureThreeText:'Les demandes sont vérifiées par un administrateur et non approuvées automatiquement.',
    plansEyebrow:'NIVEAUX DE COMPTE',plansTitle:'Choisir un niveau',plansIntro:'Ces niveaux classent uniquement les montants. Ce ne sont pas des produits d’investissement et ils ne définissent aucun rendement garanti.',plansNoteTitle:'Comment choisir ?',plansNoteText:'Comparez les montants minimum et maximum. La durée affichée est un préréglage de calcul, pas une période de blocage ni un engagement contractuel.',levelLabel:'Fourchette',minLabel:'Minimum',maxLabel:'Maximum',presetPeriod:'Préréglage de calcul',daysUnit:'jours',useLevel:'Utiliser ce niveau',unlimited:'Sans limite',
    calcEyebrow:'OUTIL ILLUSTRATIF',calcTitle:'Calculateur de scénario hypothétique',calcIntro:'Saisissez un montant, un taux annuel hypothétique et une durée. Le résultat est purement mathématique, pas un bénéfice réel.',calcPlanLabel:'Niveau de compte',calcAmountLabel:'Montant initial',calcRateLabel:'Taux annuel hypothétique',calcDaysLabel:'Durée de simulation',calcHint:'Saisissez vous-même un taux hypothétique. Ce calcul simple n’est ni une prévision du marché ni une preuve de bénéfices réels ou payables.',resultsEyebrow:'RÉSULTAT DE SIMULATION',resultsTitle:'Valeurs indicatives',dailyChange:'Variation approximative par jour',weeklyChange:'Variation approximative sur 7 jours',periodChange:'Variation sur toute la période',endingValue:'Valeur finale hypothétique',calcFormula:'Estimation hypothétique = montant × taux annuel × jours ÷ 365. Ce n’est ni un rendement réel ni une promesse de gain.',customLevel:'Montant personnalisé',
    accountEyebrow:'ESPACE COMPTE',dashboardTitle:'Votre tableau de bord',loginRequired:'Connectez-vous pour consulter vos informations.',availableBalance:'Solde disponible',balanceCaption:'Solde comptable après réservation des retraits en attente',depositRequests:'Demandes de dépôt',withdrawRequests:'Demandes de retrait',requestsCaption:'Tous les statuts',accountActivity:'ACTIVITÉ DU COMPTE',recentRequests:'Demandes récentes',dateCol:'Date',typeCol:'Type',amountCol:'Montant',statusCol:'Statut',emptyRequests:'Aucune demande pour le moment.',
    depositEyebrow:'AJOUTER DES FONDS',depositTitle:'Demande de dépôt USDT',depositIntro:'Choisissez soigneusement le réseau. Le réseau de transfert doit correspondre exactement à celui sélectionné ici.',networkLabel:'Réseau de transfert',depositAddress:'Adresse de réception',copyAddress:'Copier l’adresse',amountLabel:'Montant',txHashLabel:'Identifiant de transaction (TxID / Hash)',depositWarningTitle:'Avant le transfert',depositWarningText:'Vérifiez vous-même l’adresse et le réseau. Une demande ou un identifiant ne confirme pas la réception. Le solde ne sera crédité qu’après vérification indépendante et approbation.',sendDeposit:'Envoyer la demande de dépôt',
    withdrawEyebrow:'ENVOYER DES FONDS',withdrawTitle:'Demande de retrait USDT',withdrawIntro:'Saisissez le montant et votre adresse, puis choisissez le réseau correspondant à votre portefeuille.',withdrawWalletLabel:'Adresse du portefeuille de réception',withdrawWarningTitle:'Vérification du retrait',withdrawWarningText:'Le montant est réservé lors de la demande si le solde disponible est suffisant. L’administrateur effectue le transfert manuellement. La demande n’est payée que lorsque le statut indique « Payé ».',sendWithdrawal:'Envoyer la demande de retrait',
    adminEyebrow:'ADMINISTRATION',adminTitle:'Tableau de bord admin',adminIntro:'Vérifiez les demandes manuellement. L’approbation d’un dépôt crédite le registre une seule fois. Le paiement d’un retrait débite le registre.',pendingDeposits:'Dépôts en attente',pendingWithdrawals:'Retraits en attente',totalRequests:'Total des demandes',adminReview:'VÉRIFICATION MANUELLE',depositRequestsTitle:'Demandes de dépôt',withdrawRequestsTitle:'Demandes de retrait',refresh:'Actualiser',userCol:'ID utilisateur',networkCol:'Réseau',walletCol:'Adresse de réception',actionCol:'Action',approve:'Approuver',reject:'Refuser',markPaid:'Marquer payé',
    footerText:'VESTORA est un outil de suivi des demandes. Aucun rendement n’est garanti. Vérifiez les exigences légales et de sécurité avant tout transfert réel.',authIntro:'Utilisez votre adresse e-mail et votre mot de passe.',emailLabel:'Adresse e-mail',passwordLabel:'Mot de passe (8 caractères minimum)',nameLabel:'Nom complet',
    statusPending:'En attente',statusApproved:'Approuvé',statusRejected:'Refusé',statusPaid:'Payé',typeDeposit:'Dépôt',typeWithdrawal:'Retrait',
    msgLoginFirst:'Connectez-vous pour envoyer une demande.',msgAuthFields:'Saisissez un e-mail valide et un mot de passe d’au moins 8 caractères.',msgInvalidAmount:'Saisissez un montant valide supérieur à zéro.',msgInvalidTx:'Saisissez un identifiant de transaction valide.',msgInvalidAddress:'Le format de l’adresse ne correspond pas au réseau choisi.',msgSentDeposit:'Demande de dépôt envoyée. Aucun solde n’a été crédité.',msgSentWithdrawal:'Demande de retrait envoyée et montant disponible temporairement réservé.',msgCopied:'Adresse copiée. Vérifiez le réseau avant le transfert.',msgCopyManual:'Copie automatique impossible. Maintenez l’adresse appuyée pour la copier.',msgAdminOnly:'Cette page est réservée aux administrateurs.',msgNeedLogin:'Connectez-vous pour ouvrir cette page.',msgSignupConfirm:'Compte créé. Vous devrez peut-être confirmer votre e-mail avant la connexion.',msgLoginSuccess:'Connexion réussie.',msgLogout:'Vous êtes déconnecté.',msgNoSession:'Aucune session active.',msgDbSetup:'Certaines fonctions de base de données ne sont pas installées. Exécutez supabase_functions.sql.',msgNetwork:'Connexion au serveur impossible. Vérifiez Internet puis réessayez.',msgSaved:'Demande mise à jour.',msgConfirmApprove:'Avez-vous vérifié la réception du dépôt sur le bon réseau et souhaitez-vous l’approuver ?',msgConfirmPaid:'Avez-vous réellement envoyé les USDT à cette adresse et souhaitez-vous marquer le retrait comme payé ?',msgConfirmReject:'Voulez-vous refuser cette demande ?',msgNoData:'Aucune donnée à afficher.',msgAccountError:'Impossible de charger les données du compte.',
    financialPaused:'Les dépôts et retraits sont temporairement suspendus dans l’attente des vérifications juridiques et techniques. N’envoyez aucun fonds à une ancienne adresse.',msgFinancialPaused:'Les dépôts et retraits sont temporairement suspendus. N’effectuez aucun transfert.',lessThan:'Moins de',referralTitle:'Programme de parrainage',referralIntro:'Partagez votre lien personnel. Les commissions ne sont calculées que sur des bénéfices réels vérifiés.',referralLink:'Votre lien de parrainage',copyReferral:'Copier le lien',referralLevel1:'Niveau 1 · Parrainages directs',referralLevel2:'Niveau 2',referralLevel3:'Niveau 3',referralCommission:'Taux de commission',referralEarnings:'Commissions de parrainage enregistrées',referralNote:'Les commissions ne sont pas calculées sur les dépôts ni sur les simulations. Elles ne sont enregistrées qu’après vérification d’un bénéfice réel.',networkTRC:'Réseau TRON · TRC20',networkERC:'Réseau Ethereum · ERC20',networkBEP:'BNB Smart Chain · BEP20',close:'Fermer',loading:'Traitement…'
  },
  es: {
    navHome:'Inicio',navPlans:'Niveles',navCalculator:'Calculadora',navDashboard:'Mi cuenta',navDeposit:'Depósito',navWithdraw:'Retiro',navAdmin:'Administración',languageLabel:'Idioma',login:'Iniciar sesión',logout:'Cerrar sesión',createAccount:'Crear cuenta',
    heroEyebrow:'SEGUIMIENTO DE CUENTAS Y ACTIVOS DIGITALES',heroTitle:'Invierte con claridad. Ve más lejos.',heroText:'Consulta tu cuenta y solicitudes, y explora cálculos de ejemplo antes de tomar una decisión financiera.',explorePlans:'Ver niveles',openCalculator:'Abrir calculadora',noticeTitle:'Aviso importante',noticeText:'Los niveles y la calculadora son herramientas ilustrativas. No son una oferta de inversión ni una promesa de ganancias. Verifica licencias, operador y condiciones antes de enviar fondos.',overview:'RESUMEN',accountLevels:'Niveles de cuenta',levelsSub:'Elige un nivel según el rango del importe y usa la calculadora para simular un escenario hipotético.',viewAll:'Ver todos los niveles →',
    featureOneTitle:'Seguimiento claro',featureOneText:'Consulta el estado de depósitos, retiros y la actividad de tu cuenta.',featureTwoTitle:'Cálculos comprensibles',featureTwoText:'Cambia el importe, la tasa hipotética y el plazo para ver cómo se calcula el resultado.',featureThreeTitle:'Revisión humana',featureThreeText:'Las solicitudes son revisadas por un administrador y no se aprueban automáticamente.',
    plansEyebrow:'NIVELES DE CUENTA',plansTitle:'Elige un nivel',plansIntro:'Estos niveles solo clasifican rangos de importes. No son productos de inversión ni garantizan rendimientos.',plansNoteTitle:'¿Cómo elegir?',plansNoteText:'Compara los importes mínimo y máximo. El plazo mostrado es un ajuste de la calculadora, no un bloqueo de fondos ni un compromiso contractual.',levelLabel:'Rango del importe',minLabel:'Mínimo',maxLabel:'Máximo',presetPeriod:'Periodo predefinido',daysUnit:'días',useLevel:'Usar este nivel',unlimited:'Sin límite',
    calcEyebrow:'HERRAMIENTA ILUSTRATIVA',calcTitle:'Calculadora de escenario hipotético',calcIntro:'Introduce un importe, una tasa anual hipotética y un plazo. El resultado es solo matemático, no una ganancia real.',calcPlanLabel:'Nivel de cuenta',calcAmountLabel:'Importe inicial',calcRateLabel:'Tasa anual hipotética',calcDaysLabel:'Duración de la simulación',calcHint:'Introduce tu propia tasa hipotética. Es un cálculo simple, no una previsión del mercado ni una prueba de ganancias reales o pagables.',resultsEyebrow:'RESULTADO DE SIMULACIÓN',resultsTitle:'Valores ilustrativos',dailyChange:'Cambio aproximado por día',weeklyChange:'Cambio aproximado en 7 días',periodChange:'Cambio durante todo el periodo',endingValue:'Valor final hipotético',calcFormula:'Estimación hipotética = importe × tasa anual × días ÷ 365. No es un rendimiento real ni una promesa de ganancias.',customLevel:'Importe personalizado',
    accountEyebrow:'ÁREA DE CUENTA',dashboardTitle:'Tu panel',loginRequired:'Inicia sesión para ver los datos de tu cuenta.',availableBalance:'Saldo disponible',balanceCaption:'Saldo contable tras reservar retiros pendientes',depositRequests:'Solicitudes de depósito',withdrawRequests:'Solicitudes de retiro',requestsCaption:'Todos los estados',accountActivity:'ACTIVIDAD DE LA CUENTA',recentRequests:'Solicitudes recientes',dateCol:'Fecha',typeCol:'Tipo',amountCol:'Importe',statusCol:'Estado',emptyRequests:'Todavía no hay solicitudes.',
    depositEyebrow:'AÑADIR FONDOS',depositTitle:'Solicitud de depósito USDT',depositIntro:'Elige la red con cuidado. La red de transferencia debe coincidir exactamente con la seleccionada aquí.',networkLabel:'Red de transferencia',depositAddress:'Dirección receptora',copyAddress:'Copiar dirección',amountLabel:'Importe',txHashLabel:'ID de transacción (TxID / Hash)',depositWarningTitle:'Antes de transferir',depositWarningText:'Verifica la dirección y la red por tu cuenta. Enviar una solicitud o introducir un ID no confirma la recepción. El saldo solo se acredita tras verificar la transacción y aprobarla.',sendDeposit:'Enviar solicitud de depósito',
    withdrawEyebrow:'ENVIAR FONDOS',withdrawTitle:'Solicitud de retiro USDT',withdrawIntro:'Introduce el importe y la dirección de tu cartera; después elige la red correspondiente.',withdrawWalletLabel:'Dirección de la cartera receptora',withdrawWarningTitle:'Revisión del retiro',withdrawWarningText:'El importe queda reservado al enviar la solicitud si hay saldo suficiente. El administrador realiza la transferencia manualmente. No se considera pagada hasta que el estado indique «Pagado».',sendWithdrawal:'Enviar solicitud de retiro',
    adminEyebrow:'ADMINISTRACIÓN',adminTitle:'Panel de administración',adminIntro:'Revisa las solicitudes manualmente. Aprobar un depósito lo acredita una sola vez. Marcar un retiro como pagado lo descuenta del registro.',pendingDeposits:'Depósitos pendientes',pendingWithdrawals:'Retiros pendientes',totalRequests:'Solicitudes totales',adminReview:'REVISIÓN MANUAL',depositRequestsTitle:'Solicitudes de depósito',withdrawRequestsTitle:'Solicitudes de retiro',refresh:'Actualizar',userCol:'ID de usuario',networkCol:'Red',walletCol:'Dirección receptora',actionCol:'Acción',approve:'Aprobar',reject:'Rechazar',markPaid:'Marcar pagado',
    footerText:'VESTORA es una herramienta de seguimiento de solicitudes. No se garantiza ningún rendimiento. Verifica los requisitos legales y de seguridad antes de mover fondos reales.',authIntro:'Usa tu correo electrónico y contraseña para acceder a tu cuenta.',emailLabel:'Correo electrónico',passwordLabel:'Contraseña (mínimo 8 caracteres)',nameLabel:'Nombre completo',
    statusPending:'Pendiente de revisión',statusApproved:'Aprobado',statusRejected:'Rechazado',statusPaid:'Pagado',typeDeposit:'Depósito',typeWithdrawal:'Retiro',
    msgLoginFirst:'Inicia sesión para enviar una solicitud.',msgAuthFields:'Introduce un correo válido y una contraseña de al menos 8 caracteres.',msgInvalidAmount:'Introduce un importe válido mayor que cero.',msgInvalidTx:'Introduce un ID de transacción válido.',msgInvalidAddress:'El formato de la dirección no coincide con la red elegida.',msgSentDeposit:'Solicitud de depósito enviada. No se ha acreditado saldo.',msgSentWithdrawal:'Solicitud de retiro enviada y saldo disponible reservado temporalmente.',msgCopied:'Dirección copiada. Comprueba la red antes de transferir.',msgCopyManual:'No se pudo copiar automáticamente. Mantén pulsada la dirección para copiarla.',msgAdminOnly:'Esta página es solo para administradores.',msgNeedLogin:'Inicia sesión para abrir esta página.',msgSignupConfirm:'Cuenta creada. Puede que debas confirmar el correo antes de iniciar sesión.',msgLoginSuccess:'Has iniciado sesión.',msgLogout:'Has cerrado sesión.',msgNoSession:'No hay una sesión activa.',msgDbSetup:'Faltan funciones de base de datos. Ejecuta supabase_functions.sql.',msgNetwork:'No se pudo conectar con el servidor. Comprueba Internet e inténtalo de nuevo.',msgSaved:'Solicitud actualizada correctamente.',msgConfirmApprove:'¿Has verificado la recepción del depósito en la red correcta y quieres aprobarlo?',msgConfirmPaid:'¿Has enviado realmente los USDT a la dirección del cliente y quieres marcar el retiro como pagado?',msgConfirmReject:'¿Quieres rechazar esta solicitud?',msgNoData:'No hay datos para mostrar.',msgAccountError:'No se pudieron cargar los datos de la cuenta.',
    financialPaused:'Los depósitos y retiros están suspendidos temporalmente mientras se completan las verificaciones legales y técnicas. No envíes fondos a direcciones anteriores.',msgFinancialPaused:'Los depósitos y retiros están suspendidos temporalmente. No transfieras fondos.',lessThan:'Menos de',referralTitle:'Programa de referidos',referralIntro:'Comparte tu enlace personal. Las comisiones se calculan solo sobre beneficios reales verificados.',referralLink:'Tu enlace de referido',copyReferral:'Copiar enlace',referralLevel1:'Nivel 1 · Referidos directos',referralLevel2:'Nivel 2',referralLevel3:'Nivel 3',referralCommission:'Tasa de comisión',referralEarnings:'Comisiones de referidos registradas',referralNote:'Las comisiones no se pagan sobre depósitos ni resultados hipotéticos. Solo se registran tras verificar un beneficio real.',networkTRC:'Red TRON · TRC20',networkERC:'Red Ethereum · ERC20',networkBEP:'BNB Smart Chain · BEP20',close:'Cerrar',loading:'Procesando…'
  },
  it: {
    navHome:'Home',navPlans:'Livelli',navCalculator:'Calcolatore',navDashboard:'Il mio account',navDeposit:'Deposito',navWithdraw:'Prelievo',navAdmin:'Amministrazione',languageLabel:'Lingua',login:'Accedi',logout:'Esci',createAccount:'Crea account',
    heroEyebrow:'MONITORAGGIO ACCOUNT E ASSET DIGITALI',heroTitle:'Investi con chiarezza. Guarda oltre.',heroText:'Controlla il tuo account e le richieste ed esplora esempi di calcolo prima di prendere decisioni finanziarie.',explorePlans:'Esplora i livelli',openCalculator:'Apri il calcolatore',noticeTitle:'Avviso importante',noticeText:'Livelli e calcolatore sono strumenti illustrativi. Non sono un’offerta d’investimento né una promessa di profitto. Verifica licenze, gestore e condizioni prima di inviare fondi.',overview:'PANORAMICA',accountLevels:'Livelli account',levelsSub:'Scegli un livello in base all’importo e usa il calcolatore per simulare uno scenario ipotetico.',viewAll:'Mostra tutti i livelli →',
    featureOneTitle:'Monitoraggio chiaro',featureOneText:'Consulta lo stato delle richieste di deposito e prelievo e l’attività del tuo account.',featureTwoTitle:'Calcoli comprensibili',featureTwoText:'Modifica importo, tasso ipotetico e durata per capire il calcolo.',featureThreeTitle:'Verifica umana',featureThreeText:'Le richieste sono esaminate da un amministratore, non approvate automaticamente.',
    plansEyebrow:'LIVELLI ACCOUNT',plansTitle:'Scegli un livello',plansIntro:'I livelli classificano solo gli intervalli di importo. Non sono prodotti d’investimento e non garantiscono rendimenti.',plansNoteTitle:'Come scegliere?',plansNoteText:'Confronta gli importi minimo e massimo. Il periodo mostrato è un’impostazione del calcolatore, non un vincolo o impegno contrattuale.',levelLabel:'Intervallo importo',minLabel:'Minimo',maxLabel:'Massimo',presetPeriod:'Periodo preimpostato',daysUnit:'giorni',useLevel:'Usa questo livello',unlimited:'Senza limite',
    calcEyebrow:'STRUMENTO ILLUSTRATIVO',calcTitle:'Calcolatore di scenario ipotetico',calcIntro:'Inserisci un importo, un tasso annuo ipotetico e una durata. Il risultato è solo matematico, non un profitto reale.',calcPlanLabel:'Livello account',calcAmountLabel:'Importo iniziale',calcRateLabel:'Tasso annuo ipotetico',calcDaysLabel:'Durata della simulazione',calcHint:'Inserisci tu un tasso ipotetico. È un semplice calcolo, non una previsione di mercato né una prova di profitti reali o pagabili.',resultsEyebrow:'RISULTATO SIMULAZIONE',resultsTitle:'Valori indicativi',dailyChange:'Variazione approssimativa giornaliera',weeklyChange:'Variazione approssimativa in 7 giorni',periodChange:'Variazione dell’intero periodo',endingValue:'Valore finale ipotetico',calcFormula:'Stima ipotetica = importo × tasso annuo × giorni ÷ 365. Non è un rendimento reale né una promessa di profitto.',customLevel:'Importo personalizzato',
    accountEyebrow:'AREA ACCOUNT',dashboardTitle:'La tua dashboard',loginRequired:'Accedi per visualizzare i dati del tuo account.',availableBalance:'Saldo disponibile',balanceCaption:'Saldo contabile dopo la riserva dei prelievi in attesa',depositRequests:'Richieste di deposito',withdrawRequests:'Richieste di prelievo',requestsCaption:'Tutti gli stati',accountActivity:'ATTIVITÀ ACCOUNT',recentRequests:'Richieste recenti',dateCol:'Data',typeCol:'Tipo',amountCol:'Importo',statusCol:'Stato',emptyRequests:'Nessuna richiesta al momento.',
    depositEyebrow:'AGGIUNGI FONDI',depositTitle:'Richiesta deposito USDT',depositIntro:'Scegli attentamente la rete. La rete di trasferimento deve corrispondere esattamente a quella selezionata qui.',networkLabel:'Rete di trasferimento',depositAddress:'Indirizzo di ricezione',copyAddress:'Copia indirizzo',amountLabel:'Importo',txHashLabel:'ID transazione (TxID / Hash)',depositWarningTitle:'Prima del trasferimento',depositWarningText:'Verifica autonomamente indirizzo e rete. L’invio di una richiesta o di un ID non conferma la ricezione. Il saldo viene accreditato solo dopo la verifica indipendente e l’approvazione.',sendDeposit:'Invia richiesta di deposito',
    withdrawEyebrow:'INVIA FONDI',withdrawTitle:'Richiesta prelievo USDT',withdrawIntro:'Inserisci importo e indirizzo del wallet, poi scegli la rete corrispondente.',withdrawWalletLabel:'Indirizzo wallet di ricezione',withdrawWarningTitle:'Verifica del prelievo',withdrawWarningText:'L’importo viene riservato all’invio della richiesta se il saldo è sufficiente. L’amministratore esegue manualmente il trasferimento. La richiesta è pagata solo quando lo stato indica «Pagato».',sendWithdrawal:'Invia richiesta di prelievo',
    adminEyebrow:'AMMINISTRAZIONE PIATTAFORMA',adminTitle:'Dashboard amministratore',adminIntro:'Esamina manualmente le richieste. L’approvazione di un deposito accredita il registro una sola volta. La conferma di un prelievo pagato addebita il registro.',pendingDeposits:'Depositi in attesa',pendingWithdrawals:'Prelievi in attesa',totalRequests:'Richieste totali',adminReview:'VERIFICA MANUALE',depositRequestsTitle:'Richieste di deposito',withdrawRequestsTitle:'Richieste di prelievo',refresh:'Aggiorna',userCol:'ID utente',networkCol:'Rete',walletCol:'Indirizzo ricevente',actionCol:'Azione',approve:'Approva',reject:'Rifiuta',markPaid:'Segna pagato',
    footerText:'VESTORA è uno strumento per seguire le richieste. Nessun rendimento è garantito. Verifica i requisiti legali e di sicurezza prima di trasferire fondi reali.',authIntro:'Usa e-mail e password per accedere al tuo account.',emailLabel:'Indirizzo e-mail',passwordLabel:'Password (almeno 8 caratteri)',nameLabel:'Nome completo',
    statusPending:'In revisione',statusApproved:'Approvato',statusRejected:'Rifiutato',statusPaid:'Pagato',typeDeposit:'Deposito',typeWithdrawal:'Prelievo',
    msgLoginFirst:'Accedi prima di inviare una richiesta.',msgAuthFields:'Inserisci un’e-mail valida e una password di almeno 8 caratteri.',msgInvalidAmount:'Inserisci un importo valido maggiore di zero.',msgInvalidTx:'Inserisci un ID transazione valido.',msgInvalidAddress:'Il formato dell’indirizzo non corrisponde alla rete selezionata.',msgSentDeposit:'Richiesta di deposito inviata. Nessun saldo è stato accreditato.',msgSentWithdrawal:'Richiesta di prelievo inviata e fondi disponibili temporaneamente riservati.',msgCopied:'Indirizzo copiato. Controlla la rete prima del trasferimento.',msgCopyManual:'Copia automatica non riuscita. Tieni premuto l’indirizzo per copiarlo.',msgAdminOnly:'Questa pagina è riservata agli amministratori.',msgNeedLogin:'Accedi prima di aprire questa pagina.',msgSignupConfirm:'Account creato. Potrebbe essere necessario confermare l’e-mail prima di accedere.',msgLoginSuccess:'Accesso riuscito.',msgLogout:'Disconnessione effettuata.',msgNoSession:'Nessuna sessione di accesso attiva.',msgDbSetup:'Mancano alcune funzioni del database. Esegui supabase_functions.sql.',msgNetwork:'Impossibile connettersi al server. Controlla Internet e riprova.',msgSaved:'Richiesta aggiornata.',msgConfirmApprove:'Hai verificato la ricezione del deposito sulla rete corretta e vuoi approvarlo?',msgConfirmPaid:'Hai effettivamente inviato USDT all’indirizzo del cliente e vuoi segnare il prelievo come pagato?',msgConfirmReject:'Vuoi rifiutare questa richiesta?',msgNoData:'Nessun dato da mostrare.',msgAccountError:'Impossibile caricare i dati dell’account.',
    financialPaused:'Depositi e prelievi sono temporaneamente sospesi in attesa delle verifiche legali e tecniche. Non inviare fondi a indirizzi precedenti.',msgFinancialPaused:'Depositi e prelievi sono temporaneamente sospesi. Non trasferire fondi.',lessThan:'Meno di',referralTitle:'Programma di referral',referralIntro:'Condividi il tuo link personale. Le commissioni sono calcolate solo su profitti reali verificati.',referralLink:'Il tuo link referral',copyReferral:'Copia link',referralLevel1:'Livello 1 · Referral diretti',referralLevel2:'Livello 2',referralLevel3:'Livello 3',referralCommission:'Aliquota commissione',referralEarnings:'Commissioni referral registrate',referralNote:'Le commissioni non sono calcolate sui depositi o sui risultati ipotetici. Sono registrate solo dopo la verifica di un profitto reale.',networkTRC:'Rete TRON · TRC20',networkERC:'Rete Ethereum · ERC20',networkBEP:'BNB Smart Chain · BEP20',close:'Chiudi',loading:'Elaborazione…'
  },
  ru: {
    navHome:'Главная',navPlans:'Уровни',navCalculator:'Калькулятор',navDashboard:'Мой аккаунт',navDeposit:'Пополнение',navWithdraw:'Вывод',navAdmin:'Админ',languageLabel:'Язык',login:'Войти',logout:'Выйти',createAccount:'Создать аккаунт',
    heroEyebrow:'УЧЁТ АККАУНТА И ЦИФРОВЫХ АКТИВОВ',heroTitle:'Инвестируйте осознанно. Двигайтесь дальше.',heroText:'Отслеживайте аккаунт и заявки, изучайте понятные примеры расчётов перед финансовыми решениями.',explorePlans:'Уровни аккаунта',openCalculator:'Открыть калькулятор',noticeTitle:'Важное уведомление',noticeText:'Уровни и калькулятор носят исключительно иллюстративный характер. Это не инвестиционное предложение и не обещание прибыли. Перед переводом средств проверьте лицензии, оператора и условия.',overview:'ОБЗОР',accountLevels:'Уровни аккаунта',levelsSub:'Выберите уровень по диапазону суммы и используйте калькулятор для моделирования условного сценария.',viewAll:'Все уровни →',
    featureOneTitle:'Понятный учёт',featureOneText:'Проверяйте статусы заявок на пополнение и вывод, а также историю аккаунта.',featureTwoTitle:'Понятные расчёты',featureTwoText:'Изменяйте сумму, условную ставку и срок, чтобы увидеть принцип расчёта.',featureThreeTitle:'Ручная проверка',featureThreeText:'Заявки проверяются администратором и не одобряются автоматически.',
    plansEyebrow:'УРОВНИ АККАУНТА',plansTitle:'Выберите уровень',plansIntro:'Уровни ниже только классифицируют диапазоны сумм. Это не инвестиционные продукты и не гарантия доходности.',plansNoteTitle:'Как выбрать?',plansNoteText:'Сравните минимальную и максимальную сумму. Показанный срок является настройкой калькулятора, а не блокировкой средств или договорным обязательством.',levelLabel:'Диапазон суммы',minLabel:'Минимум',maxLabel:'Максимум',presetPeriod:'Период калькулятора',daysUnit:'дней',useLevel:'Выбрать уровень',unlimited:'Без ограничения',
    calcEyebrow:'ИЛЛЮСТРАТИВНЫЙ ИНСТРУМЕНТ',calcTitle:'Калькулятор условного сценария',calcIntro:'Введите сумму, условную годовую ставку и срок. Результат является только математической моделью, а не реальной прибылью.',calcPlanLabel:'Уровень аккаунта',calcAmountLabel:'Начальная сумма',calcRateLabel:'Условная годовая ставка',calcDaysLabel:'Период моделирования',calcHint:'Введите условную ставку самостоятельно. Это простой расчёт, а не прогноз рынка или доказательство фактической либо выплачиваемой прибыли.',resultsEyebrow:'РЕЗУЛЬТАТ МОДЕЛИРОВАНИЯ',resultsTitle:'Иллюстративные значения',dailyChange:'Примерное изменение за день',weeklyChange:'Примерное изменение за 7 дней',periodChange:'Изменение за весь период',endingValue:'Условная итоговая стоимость',calcFormula:'Условная оценка = сумма × годовая ставка × дни ÷ 365. Это не фактическая доходность и не обещание прибыли.',customLevel:'Своя сумма',
    accountEyebrow:'ЛИЧНЫЙ КАБИНЕТ',dashboardTitle:'Панель аккаунта',loginRequired:'Войдите, чтобы увидеть данные аккаунта.',availableBalance:'Доступный баланс',balanceCaption:'Баланс за вычетом зарезервированных заявок на вывод',depositRequests:'Заявки на пополнение',withdrawRequests:'Заявки на вывод',requestsCaption:'Все статусы',accountActivity:'АКТИВНОСТЬ АККАУНТА',recentRequests:'Последние заявки',dateCol:'Дата',typeCol:'Тип',amountCol:'Сумма',statusCol:'Статус',emptyRequests:'Заявок пока нет.',
    depositEyebrow:'ПОПОЛНЕНИЕ СРЕДСТВ',depositTitle:'Заявка на пополнение USDT',depositIntro:'Внимательно выберите сеть. Сеть перевода должна точно совпадать с выбранной здесь сетью.',networkLabel:'Сеть перевода',depositAddress:'Адрес получателя',copyAddress:'Скопировать адрес',amountLabel:'Сумма',txHashLabel:'ID транзакции (TxID / Hash)',depositWarningTitle:'Перед переводом',depositWarningText:'Самостоятельно проверьте адрес и сеть. Отправка заявки или ввод ID не подтверждает получение средств. Баланс будет пополнен только после независимой проверки транзакции и одобрения администратором.',sendDeposit:'Отправить заявку',
    withdrawEyebrow:'ВЫВОД СРЕДСТВ',withdrawTitle:'Заявка на вывод USDT',withdrawIntro:'Введите сумму и адрес кошелька, затем выберите соответствующую сеть получения.',withdrawWalletLabel:'Адрес кошелька получателя',withdrawWarningTitle:'Проверка вывода',withdrawWarningText:'Сумма резервируется после отправки заявки, если доступного баланса достаточно. Администратор выполняет перевод вручную. Заявка считается оплаченной только при статусе «Оплачено».',sendWithdrawal:'Отправить заявку на вывод',
    adminEyebrow:'УПРАВЛЕНИЕ ПЛАТФОРМОЙ',adminTitle:'Панель администратора',adminIntro:'Проверяйте заявки вручную. Одобрение пополнения зачисляет средства в учёт один раз. Отметка вывода как оплаченного списывает сумму.',pendingDeposits:'Ожидают пополнения',pendingWithdrawals:'Ожидают вывода',totalRequests:'Всего заявок',adminReview:'РУЧНАЯ ПРОВЕРКА',depositRequestsTitle:'Заявки на пополнение',withdrawRequestsTitle:'Заявки на вывод',refresh:'Обновить',userCol:'ID пользователя',networkCol:'Сеть',walletCol:'Адрес получателя',actionCol:'Действие',approve:'Одобрить',reject:'Отклонить',markPaid:'Отметить оплаченным',
    footerText:'VESTORA — инструмент отслеживания заявок. Доходность не гарантируется. Проверьте юридические и требования безопасности перед переводом реальных средств.',authIntro:'Используйте электронную почту и пароль для входа.',emailLabel:'Электронная почта',passwordLabel:'Пароль (не менее 8 символов)',nameLabel:'Полное имя',
    statusPending:'На проверке',statusApproved:'Одобрено',statusRejected:'Отклонено',statusPaid:'Оплачено',typeDeposit:'Пополнение',typeWithdrawal:'Вывод',
    msgLoginFirst:'Сначала войдите, чтобы отправить заявку.',msgAuthFields:'Введите корректный адрес электронной почты и пароль не короче 8 символов.',msgInvalidAmount:'Введите корректную сумму больше нуля.',msgInvalidTx:'Введите корректный ID транзакции.',msgInvalidAddress:'Формат адреса не соответствует выбранной сети.',msgSentDeposit:'Заявка на пополнение отправлена. Баланс ещё не зачислен.',msgSentWithdrawal:'Заявка на вывод отправлена, доступные средства временно зарезервированы.',msgCopied:'Адрес скопирован. Проверьте сеть перед переводом.',msgCopyManual:'Не удалось скопировать автоматически. Нажмите и удерживайте адрес.',msgAdminOnly:'Эта страница доступна только администраторам.',msgNeedLogin:'Войдите, чтобы открыть эту страницу.',msgSignupConfirm:'Аккаунт создан. Перед входом может потребоваться подтверждение электронной почты.',msgLoginSuccess:'Вы вошли в систему.',msgLogout:'Вы вышли из системы.',msgNoSession:'Нет активной сессии входа.',msgDbSetup:'Не установлены некоторые функции базы данных. Выполните supabase_functions.sql.',msgNetwork:'Не удалось подключиться к серверу. Проверьте интернет и попробуйте снова.',msgSaved:'Заявка обновлена.',msgConfirmApprove:'Вы проверили получение пополнения в правильной сети и хотите одобрить его?',msgConfirmPaid:'Вы действительно отправили USDT на адрес клиента и хотите отметить вывод как оплаченный?',msgConfirmReject:'Отклонить эту заявку?',msgNoData:'Нет данных для отображения.',msgAccountError:'Не удалось загрузить данные аккаунта.',
    financialPaused:'Пополнение и вывод временно приостановлены до завершения юридической и технической проверки. Не отправляйте средства на ранее указанные адреса.',msgFinancialPaused:'Пополнение и вывод временно приостановлены. Не переводите средства.',lessThan:'Менее',referralTitle:'Реферальная программа',referralIntro:'Поделитесь личной ссылкой. Комиссии рассчитываются только от фактической подтверждённой прибыли.',referralLink:'Ваша реферальная ссылка',copyReferral:'Копировать ссылку',referralLevel1:'Уровень 1 · Прямые приглашения',referralLevel2:'Уровень 2',referralLevel3:'Уровень 3',referralCommission:'Размер комиссии',referralEarnings:'Начисленные реферальные комиссии',referralNote:'Комиссии не начисляются с депозитов или условных результатов калькулятора. Они регистрируются только после подтверждения реальной прибыли.',networkTRC:'Сеть TRON · TRC20',networkERC:'Сеть Ethereum · ERC20',networkBEP:'BNB Smart Chain · BEP20',close:'Закрыть',loading:'Обработка…'
  }
};

const $ = id => document.getElementById(id);
const getLang = () => localStorage.getItem('vestora-language') || 'ar';
let lang = I18N[getLang()] ? getLang() : 'ar';
let sb = null;
let currentUser = null;
let isAdmin = false;
let signupMode = false;
let busy = false;

function t(key) { return I18N[lang]?.[key] ?? I18N.en[key] ?? key; }
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function formatNumber(value, digits = 2) {
  const n = Number(value);
  return new Intl.NumberFormat(lang === 'ar' ? 'en-US' : lang, {minimumFractionDigits: digits, maximumFractionDigits: digits}).format(Number.isFinite(n) ? n : 0);
}
function money(value) { return `${formatNumber(value)} USDT`; }
function toast(message) {
  const el = $('toast');
  el.textContent = message;
  el.classList.remove('hidden');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.add('hidden'), 3600);
}
function translateStatus(status) {
  return ({pending:t('statusPending'), approved:t('statusApproved'), rejected:t('statusRejected'), paid:t('statusPaid')})[status] || status;
}
function translateType(type) { return type === 'deposit' ? t('typeDeposit') : t('typeWithdrawal'); }
function dateText(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const locale = ({ar:'ar',en:'en-GB',fr:'fr-FR',es:'es-ES',it:'it-IT',ru:'ru-RU'})[lang] || 'en-GB';
  return new Intl.DateTimeFormat(locale, {dateStyle:'medium', timeStyle:'short'}).format(date);
}
function applyLanguage(next) {
  lang = I18N[next] ? next : 'ar';
  localStorage.setItem('vestora-language', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('language').value = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = t(el.dataset.i18n);
    if (value !== undefined) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  renderPlans();
  updateCalculator();
  if (currentUser) loadDashboard();
  if (isAdmin && !$('view-admin').classList.contains('hidden')) loadAdmin();
  updateAuthUI();
}

function setView(name) {
  const view = $(`view-${name}`);
  if (!view) return;
  if ((name === 'dashboard' || name === 'deposit' || name === 'withdraw') && !currentUser) {
    toast(t('msgNeedLogin'));
    openAuth();
    return;
  }
  if (name === 'admin' && !isAdmin) {
    toast(t('msgAdminOnly'));
    return;
  }
  document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
  view.classList.remove('hidden');
  document.querySelectorAll('[data-view]').forEach(el => el.classList.toggle('active', el.dataset.view === name));
  $('mobile-nav').classList.remove('open');
  $('menu-toggle').setAttribute('aria-expanded', 'false');
  window.scrollTo({top:0, behavior:'smooth'});
  if (name === 'dashboard') loadDashboard();
  if (name === 'admin') loadAdmin();
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (button) {
    event.preventDefault();
    setView(button.dataset.view);
  }
});

function renderPlan(plan) {
  const max = plan.max === null ? t('unlimited') : `${plan.maxExclusive ? t('lessThan') + ' ' : ''}${formatNumber(plan.max, 0)} USDT`;
  const min = `${formatNumber(plan.min, 0)} USDT`;
  return `<article class="plan-card ${plan.id === 'pro' ? 'featured' : ''}">
    <div class="plan-top"><span class="plan-rank">${String(plan.rank).padStart(2,'0')}</span><span class="plan-name">${plan.name}</span></div>
    <div class="plan-kicker">${t('levelLabel')}</div>
    <div class="plan-amount">${min}<span>–</span>${max}</div>
    <div class="plan-divider"></div>
    <div class="plan-detail"><span>${t('minLabel')}</span><b>${min}</b></div>
    <div class="plan-detail"><span>${t('maxLabel')}</span><b>${max}</b></div>
    <button class="btn btn-outline plan-button" type="button" data-calc="${plan.id}">${t('useLevel')}</button>
  </article>`;
}
function renderPlans() {
  const cardHTML = PLANS.map(renderPlan).join('');
  $('home-plans').innerHTML = PLANS.slice(0,3).map(renderPlan).join('');
  $('all-plans').innerHTML = cardHTML;
  $('calc-plan').innerHTML = `<option value="custom">${t('customLevel')}</option>` + PLANS.map(p => `<option value="${p.id}">${p.name} · ${formatNumber(p.min,0)} USDT</option>`).join('');
  document.querySelectorAll('[data-calc]').forEach(button => {
    button.addEventListener('click', () => {
      const plan = PLANS.find(item => item.id === button.dataset.calc);
      if (!plan) return;
      $('calc-plan').value = plan.id;
      $('calc-amount').value = plan.min;
      $('calc-days').value = 7;
      updateCalculator();
      setView('calculator');
    });
  });
}

function getPlanForAmount(amount) {
  if (amount >= 50 && amount < 200) return PLANS[0];
  if (amount >= 200 && amount < 500) return PLANS[1];
  if (amount >= 500) return PLANS[2];
  return null;
}
function updateCalculator() {
  if (!$('calc-amount')) return;
  const amount = Math.max(0, Number($('calc-amount').value) || 0);
  const plan = getPlanForAmount(amount);
  const enteredRate = Number($('calc-rate').value);
  const rate = Number.isFinite(enteredRate) ? Math.max(-100, Math.min(100, enteredRate)) : 0;
  const enteredDays = Number($('calc-days').value);
  const days = Number.isFinite(enteredDays) ? Math.max(1, Math.min(365, Math.floor(enteredDays))) : 7;
  $('calc-plan').value = plan ? plan.id : 'custom';
  const daily = amount * rate / 100 / 365;
  const weekly = daily * 7;
  const profit = daily * days;
  const total = amount + profit;
  $('calc-rate').value = String(rate);
  $('calc-days').value = String(days);
  $('out-daily').textContent = money(daily);
  $('out-weekly').textContent = money(weekly);
  $('out-period').textContent = money(profit);
  $('out-total').textContent = money(total);
  for (const id of ['out-daily','out-weekly','out-period','out-total']) {
    const value = Number($(id).textContent.replace(/[^0-9.-]/g,''));
    $(id).classList.toggle('negative', value < 0);
    $(id).classList.toggle('positive', value >= 0);
  }
}
$('calc-amount').addEventListener('input', updateCalculator);
$('calc-rate').addEventListener('change', updateCalculator);
$('calc-days').addEventListener('change', updateCalculator);
$('calc-plan').addEventListener('change', updateCalculator);

function updateAuthUI() {
  const loggedIn = Boolean(currentUser);
  $('auth-open').textContent = loggedIn ? (currentUser.email || t('navDashboard')) : t('login');
  $('auth-logout').classList.toggle('hidden', !loggedIn);
  $('auth-form').classList.toggle('hidden', loggedIn);
  $('auth-note').classList.toggle('hidden', loggedIn);
  $('admin-nav').classList.toggle('hidden', !isAdmin);
  $('admin-nav-mobile').classList.toggle('hidden', !isAdmin);
  if (loggedIn) $('auth-heading').textContent = currentUser.email || t('navDashboard');
  else $('auth-heading').textContent = signupMode ? t('createAccount') : t('login');
}
function setAuthMode() {
  $('auth-heading').textContent = signupMode ? t('createAccount') : t('login');
  $('auth-submit').textContent = signupMode ? t('createAccount') : t('login');
  $('auth-toggle').textContent = signupMode ? t('login') : t('createAccount');
  $('auth-name-wrap').classList.toggle('hidden', !signupMode);
  $('auth-password').autocomplete = signupMode ? 'new-password' : 'current-password';
  $('auth-note').textContent = t('authIntro');
}
function openAuth() {
  $('auth-email').value = currentUser?.email || '';
  $('auth-password').value = '';
  $('auth-name').value = '';
  signupMode = false;
  setAuthMode();
  updateAuthUI();
  if (!$('auth-dialog').open) $('auth-dialog').showModal();
}
$('auth-open').addEventListener('click', openAuth);
$('auth-toggle').addEventListener('click', () => { signupMode = !signupMode; setAuthMode(); });
$('auth-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (busy) return;
  const email = $('auth-email').value.trim();
  const password = $('auth-password').value;
  const fullName = $('auth-name').value.trim();
  if (!email || password.length < 8) return toast(t('msgAuthFields'));
  setBusy($('auth-submit'), true);
  try {
    let result;
    if (signupMode) {
      result = await sb.auth.signUp({email, password, options:{data:{full_name:fullName,referral_code:new URLSearchParams(window.location.search).get('ref') || null}}});
      if (result.error) throw result.error;
      if (result.data.session) {
        $('auth-dialog').close();
        await refreshSession();
        toast(t('msgLoginSuccess'));
        setView('dashboard');
      } else {
        toast(t('msgSignupConfirm'));
      }
    } else {
      result = await sb.auth.signInWithPassword({email, password});
      if (result.error) throw result.error;
      $('auth-dialog').close();
      await refreshSession();
      toast(t('msgLoginSuccess'));
      setView('dashboard');
    }
  } catch (error) { toast(friendlyError(error)); }
  finally { setBusy($('auth-submit'), false); }
});
$('auth-logout').addEventListener('click', async () => {
  try {
    const {error} = await sb.auth.signOut();
    if (error) throw error;
    $('auth-dialog').close();
    currentUser = null; isAdmin = false;
    updateAuthUI();
    toast(t('msgLogout'));
    setView('home');
  } catch (error) { toast(friendlyError(error)); }
});

function setBusy(button, state) {
  busy = state;
  if (!button) return;
  button.disabled = state;
  button.classList.toggle('is-loading', state);
}
function friendlyError(error) {
  const message = String(error?.message || '');
  if (/function .* does not exist|could not find the function|schema cache/i.test(message)) return `${t('msgDbSetup')} (${message})`;
  if (/fetch|network|failed to/i.test(message)) return t('msgNetwork');
  return message || t('msgNetwork');
}

async function refreshSession() {
  try {
    const {data, error} = await sb.auth.getSession();
    if (error) throw error;
    currentUser = data.session?.user || null;
    isAdmin = false;
    if (currentUser) {
      const {data: adminRow, error: adminError} = await sb.from('admin_users').select('user_id').eq('user_id', currentUser.id).maybeSingle();
      if (adminError) console.warn('Admin check:', adminError.message);
      isAdmin = Boolean(adminRow && !adminError);
    }
    updateAuthUI();
    if (currentUser) await loadDashboard();
  } catch (error) {
    console.error('Session refresh failed:', error);
    updateAuthUI();
  }
}
sbAuthInit();
function sbAuthInit() {
  if (!window.supabase?.createClient) {
    toast(t('msgNetwork'));
    return;
  }
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {persistSession:true, autoRefreshToken:true, detectSessionInUrl:true}
  });
  sb.auth.onAuthStateChange((event, session) => {
    // Defer network calls so they do not run inside the auth state callback lock.
    queueMicrotask(() => refreshSession());
  });
  refreshSession();
}

function requireLogin() {
  if (currentUser) return true;
  toast(t('msgLoginFirst'));
  openAuth();
  return false;
}
function validWallet(address, network) {
  const value = address.trim();
  if (network === 'TRC20') return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(value);
  return /^0x[a-fA-F0-9]{40}$/.test(value);
}
function showNetworkHint() {
  const key = ({TRC20:'networkTRC',ERC20:'networkERC',BEP20:'networkBEP'})[$('deposit-network').value];
  $('network-hint').textContent = t(key);
  $('deposit-address').textContent = t('financialPaused');
  $('copy-address').disabled = true;
}
$('deposit-network').addEventListener('change', showNetworkHint);
$('copy-address').addEventListener('click', async () => {
  if (!FINANCIAL_OPERATIONS_ENABLED) return toast(t('msgFinancialPaused'));
  const address = WALLETS[$('deposit-network').value];
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(address);
    else throw new Error('Clipboard unavailable');
    toast(t('msgCopied'));
  } catch { toast(t('msgCopyManual')); }
});
$('deposit-submit').addEventListener('click', async () => {
  if (!FINANCIAL_OPERATIONS_ENABLED) return toast(t('msgFinancialPaused'));
  if (!requireLogin() || busy) return;
  const amount = Number($('deposit-amount').value);
  const network = $('deposit-network').value;
  const txHash = $('deposit-tx').value.trim();
  if (!(amount > 0) || !Number.isFinite(amount)) return toast(t('msgInvalidAmount'));
  if (txHash.length < 20 || txHash.length > 200) return toast(t('msgInvalidTx'));
  setBusy($('deposit-submit'), true);
  try {
    const {error} = await sb.from('deposits').insert({user_id:currentUser.id, amount, network, tx_hash:txHash, status:'pending'});
    if (error) throw error;
    $('deposit-amount').value = '';
    $('deposit-tx').value = '';
    toast(t('msgSentDeposit'));
    await loadDashboard();
    setView('dashboard');
  } catch (error) { toast(friendlyError(error)); }
  finally { setBusy($('deposit-submit'), false); }
});
$('withdraw-submit').addEventListener('click', async () => {
  if (!FINANCIAL_OPERATIONS_ENABLED) return toast(t('msgFinancialPaused'));
  if (!requireLogin() || busy) return;
  const amount = Number($('withdraw-amount').value);
  const network = $('withdraw-network').value;
  const wallet = $('withdraw-address').value.trim();
  if (!(amount > 0) || !Number.isFinite(amount)) return toast(t('msgInvalidAmount'));
  if (!validWallet(wallet, network)) return toast(t('msgInvalidAddress'));
  setBusy($('withdraw-submit'), true);
  try {
    const {error} = await sb.rpc('submit_withdrawal', {p_amount:amount,p_network:network,p_wallet_address:wallet});
    if (error) throw error;
    $('withdraw-amount').value = '';
    $('withdraw-address').value = '';
    toast(t('msgSentWithdrawal'));
    await loadDashboard();
    setView('dashboard');
  } catch (error) { toast(friendlyError(error)); }
  finally { setBusy($('withdraw-submit'), false); }
});

$('copy-referral').addEventListener('click', async () => {
  const value = $('referral-link').value;
  if (!value || value === 'Referral code not available') return toast(t('msgAccountError'));
  try { await navigator.clipboard.writeText(value); toast(t('msgCopied')); }
  catch { $('referral-link').select(); toast(t('msgCopyManual')); }
});

async function loadDashboard() {
  if (!currentUser) {
    $('account-label').textContent = t('loginRequired');
    $('stat-balance').textContent = money(0);
    $('stat-deposits').textContent = '0';
    $('stat-withdrawals').textContent = '0';
    $('activity-body').innerHTML = `<tr><td colspan="4">${escapeHtml(t('loginRequired'))}</td></tr>`;
    return;
  }
  $('account-label').textContent = currentUser.email || currentUser.id;
  try {
    const [deposits, withdrawals, ledger, profile, commissions] = await Promise.all([
      sb.from('deposits').select('id,amount,status,created_at').eq('user_id',currentUser.id).order('created_at',{ascending:false}),
      sb.from('withdrawals').select('id,amount,status,created_at').eq('user_id',currentUser.id).order('created_at',{ascending:false}),
      sb.from('transactions').select('amount,transaction_type,created_at').eq('user_id',currentUser.id).order('created_at',{ascending:false}),
      sb.from('profiles').select('referral_code').eq('user_id',currentUser.id).maybeSingle(),
      sb.from('referral_commissions').select('commission_amount').eq('beneficiary_user_id',currentUser.id)
    ]);
    const problem = deposits.error || withdrawals.error || ledger.error || profile.error || commissions.error;
    if (problem) throw problem;
    const ledgerBalance = (ledger.data || []).reduce((sum,row) => sum + Number(row.amount), 0);
    const reserved = (withdrawals.data || []).filter(row => row.status === 'pending').reduce((sum,row) => sum + Number(row.amount), 0);
    $('stat-balance').textContent = money(ledgerBalance - reserved);
    const referralCode = profile.data?.referral_code || '';
    $('referral-link').value = referralCode ? `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(referralCode)}` : 'Referral code not available';
    const referralTotal = (commissions.data || []).reduce((sum,row) => sum + Number(row.commission_amount || 0), 0);
    $('referral-earnings').textContent = money(referralTotal);
    $('stat-deposits').textContent = String((deposits.data || []).length);
    $('stat-withdrawals').textContent = String((withdrawals.data || []).length);
    const rows = [
      ...(deposits.data || []).map(row => ({...row, type:'deposit'})),
      ...(withdrawals.data || []).map(row => ({...row, type:'withdrawal'}))
    ].sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
    $('activity-body').innerHTML = rows.length ? rows.map(row => `<tr><td>${escapeHtml(dateText(row.created_at))}</td><td>${escapeHtml(translateType(row.type))}</td><td>${escapeHtml(money(row.amount))}</td><td><span class="status status-${escapeHtml(row.status)}">${escapeHtml(translateStatus(row.status))}</span></td></tr>`).join('') : `<tr><td colspan="4">${escapeHtml(t('emptyRequests'))}</td></tr>`;
  } catch (error) {
    console.error('Dashboard load failed:', error);
    toast(friendlyError(error) || t('msgAccountError'));
  }
}

function emptyRow(colspan, message = t('msgNoData')) {
  return `<tr><td colspan="${colspan}" class="empty-cell">${escapeHtml(message)}</td></tr>`;
}
async function loadAdmin() {
  if (!isAdmin || !currentUser) return;
  try {
    const [deposits, withdrawals] = await Promise.all([
      sb.from('deposits').select('*').order('created_at',{ascending:false}),
      sb.from('withdrawals').select('*').order('created_at',{ascending:false})
    ]);
    const problem = deposits.error || withdrawals.error;
    if (problem) throw problem;
    const dRows = deposits.data || [];
    const wRows = withdrawals.data || [];
    $('admin-pending-deposits').textContent = String(dRows.filter(row => row.status === 'pending').length);
    $('admin-pending-withdrawals').textContent = String(wRows.filter(row => row.status === 'pending').length);
    $('admin-total-requests').textContent = String(dRows.length + wRows.length);
    $('admin-deposits').innerHTML = dRows.length ? dRows.map(row => `<tr>
      <td dir="ltr">${escapeHtml(row.user_id.slice(0,8))}…</td><td>${escapeHtml(dateText(row.created_at))}</td><td>${escapeHtml(money(row.amount))}</td><td>${escapeHtml(row.network)}</td><td class="hash-cell" dir="ltr">${escapeHtml(row.tx_hash)}</td><td><span class="status status-${escapeHtml(row.status)}">${escapeHtml(translateStatus(row.status))}</span></td>
      <td>${row.status === 'pending' ? `<div class="action-group"><button class="btn btn-gold btn-small" data-review-deposit="${escapeHtml(row.id)}" data-approve="true">${escapeHtml(t('approve'))}</button><button class="btn btn-danger btn-small" data-review-deposit="${escapeHtml(row.id)}" data-approve="false">${escapeHtml(t('reject'))}</button></div>` : '—'}</td>
    </tr>`).join('') : emptyRow(7);
    $('admin-withdrawals').innerHTML = wRows.length ? wRows.map(row => `<tr>
      <td dir="ltr">${escapeHtml(row.user_id.slice(0,8))}…</td><td>${escapeHtml(dateText(row.created_at))}</td><td>${escapeHtml(money(row.amount))}</td><td>${escapeHtml(row.network)}</td><td class="hash-cell" dir="ltr">${escapeHtml(row.wallet_address)}</td><td><span class="status status-${escapeHtml(row.status)}">${escapeHtml(translateStatus(row.status))}</span></td>
      <td>${row.status === 'pending' ? `<div class="action-group"><button class="btn btn-gold btn-small" data-review-withdraw="${escapeHtml(row.id)}" data-action="paid">${escapeHtml(t('markPaid'))}</button><button class="btn btn-danger btn-small" data-review-withdraw="${escapeHtml(row.id)}" data-action="rejected">${escapeHtml(t('reject'))}</button></div>` : '—'}</td>
    </tr>`).join('') : emptyRow(7);
  } catch (error) {
    console.error('Admin load failed:', error);
    toast(friendlyError(error));
  }
}

document.addEventListener('click', async event => {
  const depositButton = event.target.closest('[data-review-deposit]');
  const withdrawButton = event.target.closest('[data-review-withdraw]');
  if (!depositButton && !withdrawButton) return;
  if (!FINANCIAL_OPERATIONS_ENABLED) return toast(t('msgFinancialPaused'));
  if (!isAdmin || busy) return toast(t('msgAdminOnly'));
  if (depositButton) {
    const approve = depositButton.dataset.approve === 'true';
    const confirmText = approve ? t('msgConfirmApprove') : t('msgConfirmReject');
    if (!window.confirm(confirmText)) return;
    setBusy(depositButton, true);
    try {
      const {error} = await sb.rpc('admin_review_deposit', {p_deposit_id:depositButton.dataset.reviewDeposit,p_approve:approve});
      if (error) throw error;
      toast(t('msgSaved'));
      await loadAdmin();
    } catch (error) { toast(friendlyError(error)); }
    finally { setBusy(depositButton, false); }
  } else {
    const action = withdrawButton.dataset.action;
    const confirmText = action === 'paid' ? t('msgConfirmPaid') : t('msgConfirmReject');
    if (!window.confirm(confirmText)) return;
    setBusy(withdrawButton, true);
    try {
      const {error} = await sb.rpc('admin_review_withdrawal', {p_withdrawal_id:withdrawButton.dataset.reviewWithdraw,p_action:action});
      if (error) throw error;
      toast(t('msgSaved'));
      await loadAdmin();
    } catch (error) { toast(friendlyError(error)); }
    finally { setBusy(withdrawButton, false); }
  }
});

$('refresh-admin').addEventListener('click', loadAdmin);
$('language').addEventListener('change', event => applyLanguage(event.target.value));
$('menu-toggle').addEventListener('click', () => {
  const open = $('mobile-nav').classList.toggle('open');
  $('menu-toggle').setAttribute('aria-expanded', String(open));
});

// Initial UI and service setup.
showNetworkHint();
renderPlans();
applyLanguage(lang);
showNetworkHint();
updateCalculator();
