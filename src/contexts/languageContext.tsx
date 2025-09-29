import { createContext, useState, useEffect, ReactNode, useContext } from 'react';

// 定义支持的语言类型
export type Language = 'en' | 'zh' | 'es' | 'fr' | 'de' | 'ja';

// 定义语言上下文类型
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// 创建语言上下文
export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

// 定义翻译资源
const translations = {
  en: {
    'hero.title': "Let Your Money Grow Interest",
    'hero.subtitle': "Even lazy financial management can lead to wealth, all you need is a practical financial management app",
    'hero.joinRevolution': "Join the Waymo Revolution!",
    'hero.createAccount': "Create Free Account",
    'investment.title': "Investment Tiers & Daily Earnings",
    'investment.subtitle': "Choose the investment plan that fits your financial goals and start earning daily returns",
    'investment.investNow': "Invest Now",
    'investment.quote': "\"Let every day be a day of growing wealth!\"",
    'advantages.title': "Platform Advantages",
    'advantages.subtitle': "We provide unparalleled investment opportunities, offering daily returns and steady growth, so you can enjoy wealth freedom with ease!",
    'advantages.minInvest': "Minimum investment amount",
    'advantages.withdrawals': "Withdrawals",
    'advantages.processing': "Processing time",
    'advantages.automatic': "Automatic options",
    'advantages.bep20': "BEP20/POL withdrawal",
    'advantages.trc20': "TRC20-USDT withdrawal",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "Fee-free",
    'advantages.desc.fast': "Fast withdrawals, processed within 1 minute",
    'advantages.desc.available': "Deposit and withdrawal available",
    'advantages.desc.min2usdt': "Minimum 2 USDT",
    'advantages.desc.min10usdt': "Minimum 10 USDT",
    'advantages.note': "Supports binding a BEP20/POL or TRC20 withdrawal address for convenient deposits and withdrawals",
    'contact.title': "Ready to Start Your Investment Journey?",
    'contact.subtitle': "Join our dedicated team and create long-term success. As long as you have confidence and hope for the future, we are willing to be a like-minded partner.",
    'contact.moreInfo': "For more professional investment details:",
    'contact.investToday': "Invest Today",
    'contact.footer1': "Invest today and earn returns as we fuel the expansion of Waymo's cutting-edge vehicle production.",
    'contact.footer2': "With soaring demand for our vehicles, your profits will grow in line with your investment.",
    'contact.footer3': "Don't wait-secure your spot during our exclusive 30-day investment window.",
    'register.title': "Create New Account",
    'register.email': "Email",
    'register.password': "Password",
    'register.transactionPassword': "Transaction Password",
    'register.referralCode': "Referral Code",
    'register.telegram': "Telegram",
    'register.submit': "Register Now",
    'register.terms': "By registering, you agree to our Terms of Service and Privacy Policy",
    'register.alreadyAccount': "Already have an account?",
    'register.signIn': "Sign in to existing account",
  },
  zh: {
    'hero.title': "让您的财富增长利息",
    'hero.subtitle': "即使是懒惰的财务管理也能带来财富，您只需要一个实用的理财应用",
    'hero.joinRevolution': "加入Waymo革命！",
    'hero.createAccount': "创建免费账户",
    'investment.title': "投资等级与每日收益",
    'investment.subtitle': "选择适合您财务目标的投资计划，开始赚取每日收益",
    'investment.investNow': "立即投资",
    'investment.quote': "\"让每一天都成为财富增长的一天！\"",
    'advantages.title': "平台优势",
    'advantages.subtitle': "我们提供无与伦比的投资机会，提供每日回报和稳定增长，让您轻松享受财富自由！",
    'advantages.minInvest': "最低投资金额",
    'advantages.withdrawals': "提现",
    'advantages.processing': "处理时间",
    'advantages.automatic': "自动选项",
    'advantages.bep20': "BEP20/POL提现",
    'advantages.trc20': "TRC20-USDT提现",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "免手续费",
    'advantages.desc.fast': "快速提现，1分钟内处理完成",
    'advantages.desc.available': "支持自动存提",
    'advantages.desc.min2usdt': "最低2 USDT",
    'advantages.desc.min10usdt': "最低10 USDT",
    'advantages.note': "支持绑定BEP20/POL或TRC20提现地址，方便存取款",
    'contact.title': "准备好开始您的投资之旅了吗？",
    'contact.subtitle': "加入我们专业的团队，创造长期成功。只要您对未来有信心和希望，我们愿意成为志同道合的伙伴。",
    'contact.moreInfo': "了解更多专业投资详情：",
    'contact.investToday': "立即投资",
    'contact.footer1': "今天投资，随着我们推动Waymo尖端车辆生产的扩张而获得回报。",
    'contact.footer2': "随着对我们车辆需求的飙升，您的利润将与您的投资同步增长。",
    'contact.footer3': "不要等待-在我们独家的30天投资窗口期间抢占您的位置。",
    'register.title': "创建新账户",
    'register.email': "邮箱",
    'register.password': "密码",
    'register.transactionPassword': "交易密码",
    'register.referralCode': "推荐码",
    'register.telegram': " Telegram",
    'register.submit': "立即注册",
    'register.terms': "注册即表示您同意我们的服务条款和隐私政策",
    'register.alreadyAccount': "已经有账户了？",
    'register.signIn': "登录现有账户",
  },
  es: {
    'hero.title': "Haz que tu dinero genere interés",
    'hero.subtitle': "Incluso una gestión financiera perezosa puede conducir a la riqueza, todo lo que necesitas es una aplicación de gestión financiera práctica",
    'hero.joinRevolution': "¡Únete a la revolución Waymo!",
    'hero.createAccount': "Crea una cuenta gratuita",
    'investment.title': "Niveles de inversión y ganancias diarias",
    'investment.subtitle': "Elige el plan de inversión que se adapte a tus objetivos financieros y comienza a ganar rendimientos diarios",
    'investment.investNow': "Invertir ahora",
    'investment.quote': "\"¡Haz que cada día sea un día de crecimiento de la riqueza!\"",
    'advantages.title': "Ventajas de la plataforma",
    'advantages.subtitle': "¡Ofrecemos oportunidades de inversión inigualables, con rendimientos diarios y crecimiento estable, para que disfrutes de la libertad financiera con facilidad!",
    'advantages.minInvest': "Monto mínimo de inversión",
    'advantages.withdrawals': "Retiros",
    'advantages.processing': "Tiempo de procesamiento",
    'advantages.automatic': "Opciones automáticas",
    'advantages.bep20': "Retiro BEP20/POL",
    'advantages.trc20': "Retiro TRC20-USDT",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "Sin tarifas",
    'advantages.desc.fast': "Retiros rápidos, procesados en 1 minuto",
    'advantages.desc.available': "Depósito y retiro disponibles",
    'advantages.desc.min2usdt': "Mínimo 2 USDT",
    'advantages.desc.min10usdt': "Mínimo 10 USDT",
    'advantages.note': "Soporta la vinculación de una dirección de retiro BEP20/POL o TRC20 para depósitos y retiros convenientes",
    'contact.title': "¿Listo para comenzar tu viaje de inversión?",
    'contact.subtitle': "Únete a nuestro equipo dedicado y crea un éxito a largo plazo. Siempre que tengas confianza y esperanza en el futuro, estaremos dispuestos a ser un socio de ideas afines.",
    'contact.moreInfo': "Para más detalles profesionales de inversión:",
    'contact.investToday': "Invertir hoy",
    'contact.footer1': "Invierta hoy y gane rendimientos mientras impulsamos la expansión de la producción de vehículos de vanguardia de Waymo.",
    'contact.footer2': "Con la creciente demanda de nuestros vehículos, sus ganancias crecerán en línea con su inversión.",
    'contact.footer3': "No esperes: asegura tu lugar durante nuestra exclusiva ventana de inversión de 30 días.",
    'register.title': "Crea una nueva cuenta",
    'register.email': "Correo electrónico",
    'register.password': "Contraseña",
    'register.transactionPassword': "Contraseña de transacción",
    'register.referralCode': "Código de referencia",
    'register.telegram': "Telegram",
    'register.submit': "Registrar ahora",
    'register.terms': "Al registrarte, aceptas nuestros Términos de servicio y Política de privacidad",
    'register.alreadyAccount': "¿Ya tienes una cuenta?",
    'register.signIn': "Inicia sesión en tu cuenta existente",
  },
  fr: {
    'hero.title': "Faites croître vos intérêts",
    'hero.subtitle': "Même une gestion financière paresseuse peut mener à la richesse, tout ce dont vous avez besoin est une application de gestion financière pratique",
    'hero.joinRevolution': "Rejoignez la révolution Waymo !",
    'hero.createAccount': "Créer un compte gratuit",
    'investment.title': "Niveaux d'investissement et revenus quotidiens",
    'investment.subtitle': "Choisissez le plan d'investissement qui correspond à vos objectifs financiers et commencez à gagner des revenus quotidiens",
    'investment.investNow': "Investir maintenant",
    'investment.quote': "\"Que chaque jour soit un jour de croissance de la richesse !\"",
    'advantages.title': "Avantages de la plateforme",
    'advantages.subtitle': "Nous offrons des opportunités d'investissement inégalées, avec des rendements quotidiens et une croissance stable, pour que vous puissiez profiter de la liberté financière facilement !",
    'advantages.minInvest': "Montant minimum d'investissement",
    'advantages.withdrawals': "Retraits",
    'advantages.processing': "Temps de traitement",
    'advantages.automatic': "Options automatiques",
    'advantages.bep20': "Retrait BEP20/POL",
    'advantages.trc20': "Retrait TRC20-USDT",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "Sans frais",
    'advantages.desc.fast': "Retraits rapides, traités en 1 minute",
    'advantages.desc.available': "Dépôt et retrait disponibles",
    'advantages.desc.min2usdt': "Minimum 2 USDT",
    'advantages.desc.min10usdt': "Minimum 10 USDT",
    'advantages.note': "Prend en charge la liaison d'une adresse de retrait BEP20/POL ou TRC20 pour des dépôts et retraits pratiques",
    'contact.title': "Prêt à commencer votre voyage d'investissement ?",
    'contact.subtitle': "Rejoignez notre équipe dévouée et créez un succès à long terme. Tant que vous avez confiance et espoir pour l'avenir, nous sommes prêts à être un partenaire d'idées similaires.",
    'contact.moreInfo': "Pour plus de détails professionnels sur les investissements :",
    'contact.investToday': "Investir aujourd'hui",
    'contact.footer1': "Investissez dès aujourd'hui et gagnez des rendements tout en soutenant l'expansion de la production de véhicules de pointe de Waymo.",
    'contact.footer2': "Avec la demande croissante de nos véhicules, vos bénéfices augmenteront proportionnellement à votre investissement.",
    'contact.footer3': "Ne tardez pas : sécurisez votre place pendant notre fenêtre d'investissement exclusive de 30 jours.",
    'register.title': "Créer un nouveau compte",
    'register.email': "Email",
    'register.password': "Mot de passe",
    'register.transactionPassword': "Mot de passe de transaction",
    'register.referralCode': "Code de référence",
    'register.telegram': "Telegram",
    'register.submit': "S'inscrire maintenant",
    'register.terms': "En vous inscrivant, vous acceptez nos Conditions d'utilisation et notre Politique de confidentialité",
    'register.alreadyAccount': "Vous avez déjà un compte ?",
    'register.signIn': "Connectez-vous à votre compte existant",
  },
  de: {
    'hero.title': "Lassen Sie Ihr Geld Zinsen wachsen",
    'hero.subtitle': "Auch eine faule Finanzverwaltung kann zu Reichtum führen, alles, was Sie brauchen, ist eine praktische Finanzverwaltungs-App",
    'hero.joinRevolution': "Treten Sie der Waymo-Revolution bei!",
    'hero.createAccount': "Kostenloses Konto erstellen",
    'investment.title': "Investitionsstufen und tägliche Einnahmen",
    'investment.subtitle': "Wählen Sie den Investitionsplan, der zu Ihren finanziellen Zielen passt, und beginnen Sie mit täglichen Renditen",
    'investment.investNow': "Jetzt investieren",
    'investment.quote': "\"Lassen Sie jeden Tag zu einem Tag des Reichtumswachstums werden!\"",
    'advantages.title': "Vorteile der Plattform",
    'advantages.subtitle': "Wir bieten unvergleichliche Investitionsmöglichkeiten mit täglichen Renditen und stabilem Wachstum, damit Sie mühelos von finanzieller Freiheit profitieren können!",
    'advantages.minInvest': "Mindestinvestitionsbetrag",
    'advantages.withdrawals': "Abhebungen",
    'advantages.processing': "Verarbeitungszeit",
    'advantages.automatic': "Automatische Optionen",
    'advantages.bep20': "BEP20/POL-Abhebung",
    'advantages.trc20': "TRC20-USDT-Abhebung",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "Kostenzahlungfrei",
    'advantages.desc.fast': "Schnelle Abhebungen, innerhalb von 1 Minute bearbeitet",
    'advantages.desc.available': "Einzahlung und Auszahlung verfügbar",
    'advantages.desc.min2usdt': "Mindestens 2 USDT",
    'advantages.desc.min10usdt': "Mindestens 10 USDT",
    'advantages.note': "Unterstützt die Bindung einer BEP20/POL- oder TRC20-Abhebungsadresse für bequeme Ein- und Auszahlungen",
    'contact.title': "Bereit, Ihre Investitionsreise zu beginnen?",
    'contact.subtitle': "Treten Sie unserem engagierten Team bei und schaffen Sie langfristigen Erfolg. Solange Sie Vertrauen und Hoffnung für die Zukunft haben, sind wir gerne ein like-minded Partner.",
    'contact.moreInfo': "Für detailliertere professionelle Investitionsinformationen:",
    'contact.investToday': "Heute investieren",
    'contact.footer1': "Investieren Sie heute und erzielen Sie Renditen, während wir die Expansion der modernen Fahrzeugproduktion von Waymo vorantreiben.",
    'contact.footer2': "Mit steigender Nachfrage nach unseren Fahrzeugen wachsen Ihre Gewinne proportional zu Ihrer Investition.",
    'contact.footer3': "Warten Sie nicht: Sichern Sie sich Ihren Platz während unseres exklusiven 30-tägigen Investitionsfensters.",
    'register.title': "Neues Konto erstellen",
    'register.email': "E-Mail",
    'register.password': "Passwort",
    'register.transactionPassword': "Transaktionspasswort",
    'register.referralCode': "Referral-Code",
    'register.telegram': "Telegram",
    'register.submit': "Jetzt registrieren",
    'register.terms': "Mit der Registrierung akzeptieren Sie unsere Nutzungsbedingungen und Datenschutzrichtlinie",
    'register.alreadyAccount': "Haben Sie bereits ein Konto?",
    'register.signIn': "Melden Sie sich bei Ihrem bestehenden Konto an",
  },
  ja: {
    'hero.title': "お金を利殖させよう",
    'hero.subtitle': "怠惰な財務管理でも富を築くことができます。必要なのは実用的な財務管理アプリだけです",
    'hero.joinRevolution': "ウェイモ革命に参加しよう！",
    'hero.createAccount': "無料アカウントを作成",
    'investment.title': "投資レベルと日次収益",
    'investment.subtitle': "あなたの財務目標に合った投資プランを選び、日次収益を開始しましょう",
    'investment.investNow': "今すぐ投資",
    'investment.quote': "\"毎日を富の成長日としましょう！\"",
    'advantages.title': "プラットフォームの利点",
    'advantages.subtitle': "私たちは比類のない投資機会を提供し、日次収益と安定した成長を実現し、あなたが簡単に富の自由を享受できるようにします！",
    'advantages.minInvest': "最低投資金額",
    'advantages.withdrawals': "引き出し",
    'advantages.processing': "処理時間",
    'advantages.automatic': "自動オプション",
    'advantages.bep20': "BEP20/POL引き出し",
    'advantages.trc20': "TRC20-USDT引き出し",
    'advantages.desc.21usdt': "21 USDT",
    'advantages.desc.feefree': "手数料無料",
    'advantages.desc.fast': "迅速な引き出し、1分以内に処理",
    'advantages.desc.available': "入金・出金可能",
    'advantages.desc.min2usdt': "最低2 USDT",
    'advantages.desc.min10usdt': "最低10 USDT",
    'advantages.note': "BEP20/POLまたはTRC20の引き出しアドレスのバインドをサポートし、利便性の高い入出金を実現",
    'contact.title': "投資の旅を始める準備はできていますか？",
    'contact.subtitle': "私たちの専門チームに参加し、長期的な成功を築きましょう。将来への自信と希望がある限り、私たちは同調したパートナーとなりたいと願っています。",
    'contact.moreInfo': "より専門的な投資の詳細については：",
    'contact.investToday': "今日投資",
    'contact.footer1': "今日投資し、ウェイモの最先端車両生産の拡大を後押ししながら収益を得ましょう。",
    'contact.footer2': "当社の車両に対する需要の高まりに伴い、あなたの利益は投資に応じて成長します。",
    'contact.footer3': "待たないでください-当社の独占的な30日間の投資ウィンドウ中に自分の場所を確保してください。",
    'register.title': "新規アカウント作成",
    'register.email': "メールアドレス",
    'register.password': "パスワード",
    'register.transactionPassword': "取引パスワード",
    'register.referralCode': "紹介コード",
    'register.telegram': "Telegram",
    'register.submit': "今すぐ登録",
    'register.terms': "登録することで、利用規約とプライバシーポリシーに同意したものとみなされます",
    'register.alreadyAccount': "既にアカウントをお持ちですか？",
    'register.signIn': "既存のアカウントにサインイン",
  }
};

// 语言上下文提供者组件
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  // 从localStorage获取保存的语言，如果没有则默认为英语
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem('preferredLanguage') as Language;
    return savedLang || 'en';
  });

  // 当语言改变时，保存到localStorage
  useEffect(() => {
    localStorage.setItem('preferredLanguage', language);
  }, [language]);

  // 翻译函数
  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// 自定义钩子，方便使用语言上下文
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};