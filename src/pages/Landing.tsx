import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  ArrowLeft, 
  ShieldCheck, 
  BarChart3, 
  Sparkles, 
  Zap, 
  Package, 
  Database,
  PhoneCall,
  CheckCircle2,
  Globe,
  MessagesSquare,
  LogIn,
  PlayCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <div 
    className="group relative bg-white/[0.02] backdrop-blur-3xl border border-white/5 p-10 rounded-[2.5rem] hover:bg-white/[0.04] transition-all duration-700 hover:-translate-y-2 overflow-hidden"
    style={{ animation: `fade-up 0.8s ease-out ${delay}s both` }}
  >
    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-opacity opacity-0 group-hover:opacity-100" />
    <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform duration-500">
      <Icon className="w-8 h-8 text-indigo-400" />
    </div>
    <h3 className="text-2xl text-white font-black mb-4 tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-medium text-lg">{desc}</p>
  </div>
);

export default function Landing() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [loadingDemo, setLoadingDemo] = useState(false);
  const phoneNumber = "0966262458";

  const handleDemoLogin = async () => {
    if (isAuthenticated) {
      navigate('/app');
      return;
    }
    try {
      setLoadingDemo(true);
      const response = await api.post('/auth/login', { email: 'demo@viatica.com', password: 'demo123' });
      login(response.data.token, response.data.data.user);
      navigate('/app');
    } catch (err) {
      console.error('Demo login failed', err);
      alert('عذراً، فشل الدخول لحساب الديمو. يرجى التأكد من أن حساب (demo@viatica.com) موجود في قاعدة البيانات الخاصة بك.');
      navigate('/login');
    } finally {
      setLoadingDemo(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-indigo-500/30 overflow-x-hidden font-sans" dir="rtl">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-indigo-900/20 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-900/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute top-[40%] left-[20%] w-[30%] h-[30%] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
      </div>

      <div className="relative z-10 max-w-[90rem] mx-auto px-6 lg:px-12">
        {/* Navigation */}
        <header className="flex items-center justify-between py-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20 border border-white/10 transition-transform hover:scale-105">
                <img src="/viatica_logo.jpeg" alt="Viatica Logo" className="w-full h-full object-cover" />
            </div>
            <div className="hidden sm:block">
              <div className="text-2xl font-black tracking-tight text-white">Viatica</div>
              <div className="text-[9px] text-indigo-400 font-black uppercase tracking-[0.25em]">Enterprise ERP</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 bg-white/5 px-8 py-3.5 rounded-full border border-white/5 shadow-sm backdrop-blur-md">
            <a href="#features" className="text-sm font-bold text-slate-300 hover:text-white transition-colors">المميزات</a>
            <a href="#about" className="text-sm font-bold text-slate-300 hover:text-white transition-colors">عن النظام</a>
            <a href="#contact" className="text-sm font-bold text-slate-300 hover:text-white transition-colors">اتصل بنا</a>
          </nav>
        </header>

        {/* Hero Section */}
        <main className="pt-20 pb-28 relative flex flex-col lg:flex-row items-center gap-12 max-w-[85rem] mx-auto">
          <div className="flex-1 text-center lg:text-right">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8 animate-fade-up backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              <span className="text-sm font-bold text-indigo-300">النظام السحابي الأحدث لإدارة مستودعات الأدوية</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.1] mb-8 text-white animate-fade-up" style={{ animationDelay: '0.1s' }}>
              إدارة مستودعات <br/>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-gradient-x">
                لا تعرف المستحيل.
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed mb-12 max-w-2xl mx-auto lg:mx-0 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              المنصة السحابية الأقوى لإدارة سلسلة التوريد الدوائية. 
              سيطرة مطلقة على المخزون، تتبع مالي بالقرش، وتقارير لحظية تدفع نمو أعمالك بثقة.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              {/* Secondary CTA: Demo Access */}
              <button
                onClick={handleDemoLogin}
                disabled={loadingDemo}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indigo-600 text-white font-black text-lg hover:bg-indigo-500 shadow-xl shadow-indigo-600/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group disabled:opacity-70 disabled:cursor-wait"
              >
                <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {loadingDemo ? 'جاري الدخول...' : 'تجربة النظام (Demo)'}
              </button>

              {/* Primary CTA: Actual Login / Dashboard */}
              <Link
                to={isAuthenticated ? '/app' : '/login'}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl border-2 border-white/10 bg-white/5 backdrop-blur-md text-white font-bold text-lg hover:bg-white/10 hover:border-indigo-400 transition-all flex items-center justify-center gap-3 group"
              >
                {isAuthenticated ? 'لوحة التحكم الأساسية' : 'تسجيل الدخول لحسابي'}
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
          {/* Dashboard Premium Preview Element */}
          <div className="flex-1 w-full max-w-3xl hidden lg:block animate-fade-in relative perspective-[1000px] z-10" style={{ animationDelay: '0.4s' }}>
             {/* Glowing orb behind the dashboard */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-indigo-600/20 blur-[120px] rounded-full" />
             
             <div className="relative w-full aspect-[4/3] bg-[#0f172a]/95 backdrop-blur-2xl rounded-[2rem] border border-white/10 shadow-[0_0_100px_rgba(79,70,229,0.2)] overflow-hidden transform rotate-y-[-8deg] rotate-x-[4deg] hover:rotate-y-0 hover:rotate-x-0 transition-transform duration-700 ease-out flex flex-col">
                 
                 {/* Window Controls & Header */}
                 <div className="h-12 bg-white/5 border-b border-white/10 flex items-center justify-between px-5 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm shadow-rose-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50"></div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-5 w-32 bg-white/5 rounded-full border border-white/5"></div>
                        <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                            <div className="w-4 h-4 bg-indigo-400 rounded-full"></div>
                        </div>
                    </div>
                 </div>

                 {/* Mockup Content Area */}
                 <div className="flex-1 flex overflow-hidden">
                    {/* Mockup Sidebar */}
                    <div className="w-48 bg-white/[0.02] border-l border-white/5 p-4 flex flex-col gap-2">
                        <div className="flex items-center gap-3 mb-6 px-2">
                            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                <Database className="w-4 h-4 text-white" />
                            </div>
                            <div className="h-4 w-16 bg-white/80 rounded"></div>
                        </div>
                        <div className="flex items-center gap-3 p-2.5 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400">
                            <BarChart3 className="w-4 h-4" />
                            <span className="text-xs font-bold">الرئيسية</span>
                        </div>
                        <div className="flex items-center gap-3 p-2.5 hover:bg-white/5 rounded-xl text-slate-500 transition-colors">
                            <Package className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-400">المخزون</span>
                        </div>
                        <div className="flex items-center gap-3 p-2.5 hover:bg-white/5 rounded-xl text-slate-500 transition-colors">
                            <Zap className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-400">المبيعات</span>
                        </div>
                        <div className="flex items-center gap-3 p-2.5 hover:bg-white/5 rounded-xl text-slate-500 transition-colors">
                            <ShieldCheck className="w-4 h-4" />
                            <span className="text-xs font-bold text-slate-400">التقارير</span>
                        </div>
                    </div>

                    {/* Mockup Main Canvas */}
                    <div className="flex-1 p-6 flex flex-col gap-6">
                        <div className="flex justify-between items-center">
                            <div className="h-6 w-32 bg-white/90 rounded-md"></div>
                            <div className="h-8 w-24 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20"></div>
                        </div>

                        {/* Stat Cards */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                                <div className="text-[10px] text-slate-400 font-bold mb-2">إجمالي المبيعات</div>
                                <div className="text-xl font-black text-white dir-ltr">12,500K</div>
                                <div className="text-[9px] text-emerald-400 mt-2 flex items-center gap-1">+14% ارتفاع</div>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                                <div className="text-[10px] text-slate-400 font-bold mb-2">الطلبات النشطة</div>
                                <div className="text-xl font-black text-white dir-ltr">432</div>
                                <div className="text-[9px] text-emerald-400 mt-2 flex items-center gap-1">+5% ارتفاع</div>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/20 blur-xl rounded-full"></div>
                                <div className="text-[10px] text-indigo-300 font-bold mb-2 relative z-10">الرصيد المتاح</div>
                                <div className="text-xl font-black text-white dir-ltr relative z-10">4.2M ل.س</div>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col">
                            <div className="h-4 w-24 bg-slate-500 rounded mb-4"></div>
                            <div className="flex-1 flex items-end justify-between gap-2 px-2 pb-2">
                                {[40, 65, 30, 85, 50, 95, 70].map((h, i) => (
                                    <div key={i} className="w-full bg-indigo-500/20 rounded-t-sm hover:bg-indigo-500/50 transition-colors group relative" style={{ height: `${h}%` }}>
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-slate-900 text-[8px] px-1.5 py-0.5 rounded font-bold">
                                            {h}K
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                 </div>
             </div>
          </div>
        </main>

        {/* Brand Trust Section */}
        <section className="py-10 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm">
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="flex items-center gap-3 text-xl font-black tracking-tight"><ShieldCheck className="w-8 h-8"/> أمان بنكي</div>
                <div className="flex items-center gap-3 text-xl font-black tracking-tight"><Database className="w-8 h-8"/> حوسبة سحابية</div>
                <div className="flex items-center gap-3 text-xl font-black tracking-tight"><Globe className="w-8 h-8"/> وصول من أي مكان</div>
            </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-32 relative">
            <div className="text-center mb-20">
                <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">كل ما تحتاجه للنجاح.</h2>
                <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">أدوات متطورة وموثوقة مصممة خصيصاً لإدارة عمليات قطاع الأدوية والمستودعات بدقة متناهية.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <FeatureCard 
                    delay={0.1}
                    icon={Package}
                    title="مخزون حي وذكي"
                    desc="تتبع دقيق بالعلبة والكرتونة، تنبيهات قبل انتهاء الصلاحية، وجرد لحظي يمنع أي تسرب مالي."
                />
                <FeatureCard 
                    delay={0.2}
                    icon={BarChart3}
                    title="محاسبة وتقارير P&L"
                    desc="لوحة بيانات تعرض صافي الأرباح، المصاريف، المديونيات، ومعدلات النمو بضغطة زر واحدة."
                />
                <FeatureCard 
                    delay={0.3}
                    icon={ShieldCheck}
                    title="تدقيق Audit Trail"
                    desc="حماية مطلقة لحقوقك. كل عملية إضافة أو حذف مسجلة بالتاريخ والوقت والمستخدم."
                />
                <FeatureCard 
                    delay={0.4}
                    icon={CheckCircle2}
                    title="دقة المعاملات المالية"
                    desc="نظام يضمن عدم خصم أي بضاعة دون تسجيل قيمتها المالية لتفادي الأخطاء البشرية."
                />
                <FeatureCard 
                    delay={0.5}
                    icon={Sparkles}
                    title="عروض تسويقية"
                    desc="محرك عروض يتيح لك برمجة خصومات وبونص تلقائي للصيدليات لرفع حجم المبيعات."
                />
                <FeatureCard 
                    delay={0.6}
                    icon={Zap}
                    title="نقطة بيع POS طيارة"
                    desc="واجهة مبيعات سريعة تدعم الباركود والبحث المتقدم لإصدار فواتير ضخمة في ثوانٍ."
                />
            </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="py-32">
            <div className="relative rounded-[4rem] bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 p-12 lg:p-24 overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(79,70,229,0.2)]">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full" />
                
                <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
                    <div className="lg:w-1/2 text-right">
                        <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight tracking-tighter">نحن هنا <br/><span className="text-indigo-400">لخدمتك.</span></h2>
                        <p className="text-2xl text-indigo-100/70 font-medium mb-12 leading-relaxed">
                            هل لديك استفسار؟ هل ترغب في حجز عرض توضيحي (Demo) مخصص لمستودعك؟ تواصل معنا مباشرة!
                        </p>
                        
                        <div className="flex flex-col gap-6">
                            <a href={`tel:${phoneNumber}`} className="flex items-center gap-6 group">
                                <div className="w-16 h-16 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                                    <PhoneCall className="w-8 h-8 text-indigo-300 group-hover:text-white" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-indigo-300/80 mb-1">اتصال هاتفي</div>
                                    <div className="text-3xl font-black text-white tracking-widest dir-ltr">{phoneNumber}</div>
                                </div>
                            </a>
                            
                            <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noreferrer" className="flex items-center gap-6 group mt-4">
                                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500 transition-colors">
                                    <MessagesSquare className="w-8 h-8 text-emerald-400 group-hover:text-white" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-emerald-400/80 mb-1">واتساب مباشر</div>
                                    <div className="text-2xl font-black text-white">تحدث معنا عبر WhatsApp</div>
                                </div>
                            </a>
                        </div>
                    </div>
                    
                    <div className="lg:w-1/2 w-full">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 text-center relative overflow-hidden">
                             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500" />
                             <h3 className="text-3xl font-black mb-6">احصل على نسختك الآن</h3>
                             <p className="text-slate-400 mb-10 text-lg">جاهز لنقل أعمالك للمستوى التالي؟ احصل على حساب تجريبي فوري.</p>
                             <Link
                                to="/login"
                                className="inline-flex w-full px-10 py-6 rounded-full bg-white text-indigo-950 font-black text-2xl hover:scale-105 transition-all shadow-2xl items-center justify-center gap-4"
                            >
                                تسجيل الدخول لحسابك
                                <ArrowLeft className="w-6 h-6" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl overflow-hidden grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
                <img src="/viatica_logo.jpeg" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="text-right">
               <span className="text-2xl font-black tracking-tight text-white block mb-1">Viatica ERP</span>
               <span className="text-sm font-bold text-slate-500">منصة إدارة المستودعات المتكاملة.</span>
            </div>
          </div>

          <div className="text-center md:text-left">
             <div className="text-sm font-bold text-slate-500 mb-2">الدعم الفني والمبيعات</div>
             <div className="text-xl font-black text-white tracking-wider dir-ltr">{phoneNumber}</div>
          </div>
        </footer>
        
        <div className="py-6 text-center border-t border-white/5">
             <div className="text-sm text-slate-600 font-black">© {new Date().getFullYear()} Viatica Systems. All rights reserved.</div>
        </div>
      </div>

      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
        @keyframes fade-up {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease-out both;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out both;
        }
        .dir-ltr { direction: ltr; display: inline-block; }
      `}</style>
    </div>
  );
}

