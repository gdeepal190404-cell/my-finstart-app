import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, 
  ShieldCheck, 
  Leaf, 
  Compass, 
  ArrowRight, 
  Frown, 
  Eye, 
  ShoppingCart, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown, 
  Play, 
  Zap, 
  Flame, 
  Star, 
  Lock, 
  ChevronRight, 
  Heart, 
  Info, 
  Calendar, 
  Timer, 
  Lightbulb, 
  FlaskConical, 
  Bitcoin, 
  Wallet, 
  Activity,
  Languages,
  School
} from "lucide-react";
import { Layout } from "./components/Layout";
import { Card, Button, ProgressBar } from "./components/UI";
import { View, UserState } from "./types";
import { explainInSimpleWords } from "./services/geminiService";

export default function App() {
  const [currentView, setCurrentView] = useState<View>('onboarding');
  const [userState, setUserState] = useState<UserState>({
    name: "Sahil",
    riskProfile: null,
    currentStep: 1,
    totalSteps: 4,
    isPro: true,
    simpleMode: true,
    streak: 5
  });

  const setView = (view: View) => {
    setCurrentView(view);
    // Update steps based on view
    if (view === 'onboarding') setUserState(s => ({ ...s, currentStep: 1 }));
    if (view === 'risk-quiz') setUserState(s => ({ ...s, currentStep: 2 }));
    if (view === 'result') setUserState(s => ({ ...s, currentStep: 4 }));
  };

  return (
    <Layout currentView={currentView} setView={setView} userState={userState}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          {currentView === 'onboarding' && <OnboardingView setView={setView} />}
          {currentView === 'risk-quiz' && <RiskQuizView setView={setView} setUserState={setUserState} />}
          {currentView === 'result' && <ResultView setView={setView} userState={userState} />}
          {currentView === 'dashboard' && <DashboardView setView={setView} userState={userState} />}
          {currentView === 'learning' && <LearningView setView={setView} />}
          {currentView === 'investment-detail' && <InvestmentDetailView setView={setView} />}
          {currentView === 'fomo-warning' && <FomoWarningView setView={setView} />}
          {currentView === 'virtual-portfolio' && <VirtualPortfolioView setView={setView} />}
          {currentView === 'profile' && <ProfileView setView={setView} userState={userState} />}
          {currentView === 'pro-detail' && <ProDetailView setView={setView} />}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

// --- Views ---

const OnboardingView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="space-y-12">
    <div className="space-y-4">
      <h1 className="font-headline text-5xl font-bold tracking-tight leading-[1.1]">
        Why do you want <br />
        <span className="text-secondary">to invest?</span>
      </h1>
      <p className="text-on-surface-variant text-lg">
        We'll personalize your portfolio based on your financial goals.
      </p>
    </div>

    <div className="grid gap-4">
      <Card onClick={() => setView('risk-quiz')}>
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mr-5">
          <Car className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h3 className="font-body font-bold text-xl text-on-surface">Save for a car/bike</h3>
          <p className="text-on-surface-variant text-sm mt-1">Short to mid-term growth</p>
        </div>
        <ArrowRight className="ml-auto w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>

      <Card onClick={() => setView('risk-quiz')}>
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mr-5">
          <ShieldCheck className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h3 className="font-body font-bold text-xl text-on-surface">Build an emergency fund</h3>
          <p className="text-on-surface-variant text-sm mt-1">Safety first, high liquidity</p>
        </div>
        <ArrowRight className="ml-auto w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>

      <Card onClick={() => setView('risk-quiz')}>
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mr-5">
          <Leaf className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h3 className="font-body font-bold text-xl text-on-surface">Start early for retirement</h3>
          <p className="text-on-surface-variant text-sm mt-1">Long-term wealth creation</p>
        </div>
        <ArrowRight className="ml-auto w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>

      <Card onClick={() => setView('risk-quiz')}>
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mr-5">
          <Compass className="w-8 h-8 text-secondary" />
        </div>
        <div>
          <h3 className="font-body font-bold text-xl text-on-surface">Just exploring</h3>
          <p className="text-on-surface-variant text-sm mt-1">Learn how markets work</p>
        </div>
        <ArrowRight className="ml-auto w-5 h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
      </Card>
    </div>

    <div className="pt-8">
      <Button onClick={() => setView('risk-quiz')}>Continue</Button>
      <p className="text-center mt-4 text-on-surface-variant/40 font-label text-[10px] uppercase tracking-widest">
        Press continue to see your custom path
      </p>
    </div>
  </div>
);

const RiskQuizView = ({ setView, setUserState }: { setView: (v: View) => void, setUserState: any }) => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-3xl font-bold text-on-surface">Risk Profile</h2>
          <span className="font-headline text-2xl font-bold text-on-surface">50%</span>
        </div>
        <ProgressBar progress={50} />
      </div>

      <div className="space-y-4">
        <h1 className="font-headline text-4xl font-bold leading-tight tracking-tight text-on-surface">
          If the market drops 10%, how would you feel?
        </h1>
        <p className="text-on-surface-variant text-lg font-medium opacity-80">
          Don't worry, there are no wrong answers.
        </p>
      </div>

      <div className="grid gap-4">
        <Card active={selected === 0} onClick={() => setSelected(0)}>
          <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Frown className="w-6 h-6" />
          </div>
          <span className="ml-6 text-xl font-semibold text-on-surface tracking-tight">I'd panic and sell everything</span>
        </Card>

        <Card active={selected === 1} onClick={() => setSelected(1)}>
          <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant group-hover:bg-primary group-hover:text-on-primary transition-colors">
            <Eye className="w-6 h-6" />
          </div>
          <span className="ml-6 text-xl font-semibold text-on-surface tracking-tight">I'd wait and see</span>
        </Card>

        <Card active={selected === 2} onClick={() => setSelected(2)}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${selected === 2 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant'}`}>
            <ShoppingCart className="w-6 h-6" />
          </div>
          <span className={`ml-6 text-xl font-bold tracking-tight ${selected === 2 ? 'text-primary' : 'text-on-surface'}`}>I'd buy more (opportunity!)</span>
          {selected === 2 && <CheckCircle className="ml-auto w-6 h-6 text-primary" />}
        </Card>
      </div>

      <div className="pt-8">
        <Button 
          onClick={() => {
            setUserState((s: any) => ({ ...s, riskProfile: 'Moderate' }));
            setView('result');
          }} 
          icon={ArrowRight}
        >
          Next Question
        </Button>
      </div>
    </div>
  );
};

const ResultView = ({ setView, userState }: { setView: (v: View) => void, userState: UserState }) => (
  <div className="space-y-12">
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <span className="font-headline text-secondary text-sm font-bold tracking-widest uppercase">Assessment Complete</span>
        <span className="font-headline text-primary text-xl font-bold">4/4</span>
      </div>
      <ProgressBar progress={100} />
    </div>

    <section>
      <h1 className="font-headline text-on-surface text-5xl font-bold tracking-tight leading-[1.1] mb-4">
        You're a <span className="text-primary">{userState.riskProfile}</span> Investor!
      </h1>
      <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
        You strike a balance between playing it safe and chasing growth. Here's what that looks like in the real world.
      </p>
    </section>

    <div className="grid grid-cols-1 gap-4">
      <div className="bg-surface-container-low rounded-lg p-6 relative overflow-hidden group border border-outline-variant/10">
        <TrendingUp className="absolute top-4 right-4 w-16 h-16 text-primary opacity-10" />
        <p className="font-label text-primary text-xs font-bold uppercase tracking-widest mb-2">Potential Gain</p>
        <div className="font-headline text-4xl font-bold text-on-surface mb-1">₹5,000</div>
        <p className="text-on-surface-variant text-sm">In a strong market year</p>
        <div className="mt-4 h-1 w-24 bg-primary/20 rounded-full overflow-hidden">
          <div className="h-full w-3/4 bg-primary" />
        </div>
      </div>

      <div className="bg-surface-container-low rounded-lg p-6 relative overflow-hidden group border border-outline-variant/10">
        <TrendingDown className="absolute top-4 right-4 w-16 h-16 text-error opacity-10" />
        <p className="font-label text-error text-xs font-bold uppercase tracking-widest mb-2">Risk Exposure</p>
        <div className="font-headline text-4xl font-bold text-on-surface mb-1">₹2,000</div>
        <p className="text-on-surface-variant text-sm">In a market downturn</p>
        <div className="mt-4 h-1 w-24 bg-error/20 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-error" />
        </div>
      </div>

      <div className="bg-surface-container-high rounded-lg p-8 border border-outline-variant/10 relative overflow-hidden">
        <h3 className="font-headline text-xl font-bold text-on-surface mb-8">Risk-Reward Spectrum</h3>
        <div className="relative h-32 flex items-end justify-between gap-2 px-4 mb-4">
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="w-full bg-surface-variant rounded-t-md h-8 opacity-40" />
            <span className="text-[10px] text-on-surface-variant uppercase font-bold">Safe</span>
          </div>
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="w-full bg-gradient-to-t from-primary to-primary-container rounded-t-md h-24 shadow-[0_0_20px_rgba(87,238,134,0.3)]" />
            <span className="text-[10px] text-primary uppercase font-extrabold tracking-tighter">Moderate</span>
          </div>
          <div className="flex flex-col items-center gap-2 w-full">
            <div className="w-full bg-surface-variant rounded-t-md h-16 opacity-40" />
            <span className="text-[10px] text-on-surface-variant uppercase font-bold">Aggressive</span>
          </div>
        </div>
        <p className="text-center text-sm text-on-surface-variant italic">
          "A middle-path strategy focused on wealth creation with controlled volatility."
        </p>
      </div>
    </div>

    <div className="flex flex-col gap-4">
      <Button onClick={() => setView('dashboard')}>Go to Dashboard</Button>
      <button className="w-full py-4 text-secondary font-headline font-bold text-sm uppercase tracking-widest hover:opacity-70 transition-opacity">
        Recalculate Score
      </button>
    </div>
  </div>
);

const DashboardView = ({ setView, userState }: { setView: (v: View) => void, userState: UserState }) => (
  <div className="space-y-10">
    <section className="space-y-2">
      <p className="text-primary font-label text-xs uppercase tracking-[0.3em] font-bold">Welcome back</p>
      <h1 className="text-5xl font-headline font-bold tracking-tighter text-on-surface">Hi, {userState.name}.</h1>
      <p className="text-secondary/70 font-body text-sm italic">"Most beginners start here."</p>
    </section>

    <section className="relative group">
      <div className="absolute -inset-2 bg-gradient-to-r from-primary/10 to-transparent blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
      <div className="relative bg-surface-container-low rounded-lg p-6 border-l-4 border-primary overflow-hidden">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-1">Portfolio Snapshot</p>
            <h2 className="text-3xl font-headline font-bold text-on-surface">₹12,450.00</h2>
            <div className="flex items-center gap-2 mt-2 bg-primary/10 w-fit px-3 py-1 rounded-full border border-primary/20">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-primary font-bold text-sm">You're up ₹150 this week (Nice!)</span>
            </div>
          </div>
          <div className="w-24 h-16 bg-surface-container-highest/30 rounded-md overflow-hidden flex items-end px-1 gap-1">
            {[30, 45, 40, 60, 55, 85].map((h, i) => (
              <div key={i} className={`w-2 bg-primary rounded-t-sm ${i === 5 ? 'glow-primary' : `opacity-${(i + 2) * 10}`}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="relative">
      <div className="bg-surface-container-low rounded-lg overflow-hidden flex flex-col shadow-[0px_24px_48px_rgba(0,0,0,0.4)]">
        <div className="relative h-40 bg-secondary-container">
          <img 
            src="https://picsum.photos/seed/charts/400/200" 
            alt="Charts" 
            className="w-full h-full object-cover mix-blend-overlay opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-secondary text-on-secondary-fixed flex items-center justify-center shadow-lg active:scale-90 duration-300">
              <Play className="w-8 h-8 fill-current" />
            </div>
          </div>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <span className="bg-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-secondary/30">Module 2</span>
            <span className="text-secondary/60 text-xs font-bold">45% Complete</span>
          </div>
          <div>
            <h3 className="text-secondary font-headline text-xl font-bold leading-tight mb-2">Next lesson: What is an Index Fund?</h3>
            <p className="text-on-surface-variant text-sm font-body">Learn how to own the entire stock market in under 5 minutes.</p>
          </div>
          <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-[45%] rounded-full shadow-[0_0_8px_#c3c0ff]" />
          </div>
        </div>
      </div>
    </section>

    <section className="grid grid-cols-1 gap-6">
      <div className="bg-surface-container-low p-6 rounded-lg space-y-4 border border-outline-variant/10 group hover:bg-surface-container transition-colors">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary glow-primary">
          <Zap className="w-6 h-6 fill-current" />
        </div>
        <h3 className="text-on-surface font-headline text-lg font-bold">Recommended SIP</h3>
        <p className="text-on-surface-variant text-sm font-body leading-relaxed">
          Start with <span className="text-primary font-bold">₹500/month</span> in the Nifty 50. High growth with lower risk for beginners.
        </p>
        <Button onClick={() => setView('investment-detail')} className="py-3 text-sm">Invest Now</Button>
      </div>

      <div className="bg-surface-container-low p-6 rounded-lg flex flex-col justify-between border border-outline-variant/10">
        <div className="flex items-center gap-3">
          <Flame className="w-10 h-10 text-orange-500 fill-current" />
          <div>
            <p className="text-on-surface font-headline font-bold text-xl leading-none">5 Day Streak</p>
            <p className="text-on-surface-variant text-xs font-label uppercase tracking-widest mt-1">Don't break it!</p>
          </div>
        </div>
        <div className="mt-6 flex justify-between items-center bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/5">
          <div className="flex gap-1.5">
            {['M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i < 5 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant opacity-40'}`}>
                {d}
              </div>
            ))}
          </div>
          <Star className="w-5 h-5 text-primary fill-current" />
        </div>
      </div>
    </section>
  </div>
);

const LearningView = ({ setView }: { setView: (v: View) => void }) => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleExplain = async () => {
    setLoading(true);
    const text = await explainInSimpleWords("Index Fund");
    setExplanation(text);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="w-full">
        <p className="font-label text-primary text-[10px] uppercase tracking-[0.2em] mb-2">Investing Basics • Part 3</p>
        <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface leading-tight">Mastering Markets</h1>
      </div>

      <div className="relative w-full aspect-[3/4] group">
        <div className="h-full w-full bg-surface-container-low rounded-lg p-8 flex flex-col border border-outline-variant/10 shadow-[0px_24px_48px_rgba(0,0,0,0.4)] relative z-10 overflow-hidden">
          <div className="flex items-start justify-between mb-8">
            <h2 className="font-headline text-4xl font-extrabold text-on-surface max-w-[250px] leading-none tracking-tighter">
              What is an <span className="text-primary">Index Fund</span>?
            </h2>
            <div className="bg-surface-container-high p-3 rounded-2xl">
              <School className="w-8 h-8 text-secondary" />
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center text-center space-y-8">
            <div className="relative w-32 h-32 bg-surface-container-high rounded-3xl flex items-center justify-center transform rotate-6 border border-primary/20">
              <img 
                src="https://picsum.photos/seed/basket/200/200" 
                alt="Basket" 
                className="w-20 h-20 object-contain opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-2 -right-2 bg-primary text-on-primary text-xs font-bold px-2 py-1 rounded-lg">50+</div>
            </div>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed">
              Think of it like a <span className="text-on-surface font-bold">basket</span> of the top 50 Indian companies.
            </p>
            {explanation && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-primary/10 p-4 rounded-xl border border-primary/20 text-sm italic text-primary"
              >
                {explanation}
              </motion.div>
            )}
          </div>

          <div className="mt-8 space-y-6">
            <Button variant="glass" onClick={handleExplain} icon={Languages}>
              {loading ? "Thinking..." : "Explain in simple words"}
            </Button>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[65%] rounded-full glow-track" />
              </div>
              <div className="flex items-center gap-1 bg-surface-container-highest px-3 py-1 rounded-full">
                <span className="text-sm font-bold text-primary">65%</span>
                <Flame className="w-4 h-4 text-orange-400 fill-current" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-surface-container-lowest/50 rounded-lg -rotate-3 -z-10 scale-95 border border-outline-variant/5" />
      </div>

      <div className="flex justify-center items-center gap-2">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary' : 'bg-surface-container-high'}`} />
        ))}
      </div>
    </div>
  );
};

const InvestmentDetailView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="space-y-8">
    <div className="space-y-4">
      <h1 className="font-headline text-on-surface text-4xl font-bold tracking-tight leading-tight">The Best Fund<br />for You</h1>
      <div className="relative rounded-lg overflow-hidden h-48 group">
        <img 
          src="https://picsum.photos/seed/market/600/400" 
          alt="Market" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4">
          <span className="bg-secondary text-on-secondary-fixed-variant px-3 py-1 rounded-full text-xs font-bold font-headline uppercase tracking-widest">Nifty 50 Index</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4">
      <div className="bg-surface-container-low rounded-lg p-6 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="bg-secondary-container/30 p-3 rounded-full">
            <Info className="w-6 h-6 text-secondary" />
          </div>
          <div>
            <h3 className="font-headline text-lg font-bold text-secondary mb-2">Why this fund?</h3>
            <p className="text-on-surface-variant leading-relaxed">It spreads your money across the 50 biggest companies in India, making it lower risk.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-high rounded-lg p-5">
          <span className="text-xs font-bold font-label text-outline uppercase tracking-widest mb-3 block">Risk Level</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#57EE86]" />
            <span className="text-on-surface font-headline font-bold">Moderate</span>
          </div>
          <span className="text-primary text-[10px] mt-1 block font-medium tracking-wide">(Safe-ish)</span>
        </div>
        <div className="bg-surface-container-high rounded-lg p-5">
          <span className="text-xs font-bold font-label text-outline uppercase tracking-widest mb-3 block">Ideal Horizon</span>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-secondary" />
            <span className="text-on-surface font-headline font-bold">1 Year+</span>
          </div>
        </div>
      </div>
    </div>

    <section className="bg-surface-container-lowest border-b border-primary/20 rounded-lg p-6">
      <span className="text-xs font-bold font-label text-outline uppercase tracking-widest mb-4 block">1 Year Projection</span>
      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-on-surface text-4xl font-headline font-bold tracking-tighter">₹6,500</span>
        <span className="text-primary text-sm font-bold">(+₹500 growth)</span>
      </div>
      <p className="text-on-surface-variant text-sm mb-6">₹500/month could become ₹6,500 in 1 year (Estimated)</p>
      <div className="h-2 w-full bg-secondary/20 rounded-full relative overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-4/5 primary-gradient shadow-[0_0_10px_rgba(87,238,134,0.5)] rounded-full" />
      </div>
      <div className="flex justify-between mt-2">
        <span className="text-[10px] font-bold text-outline">TODAY</span>
        <span className="text-[10px] font-bold text-primary">PROJECTED</span>
      </div>
    </section>

    <Button onClick={() => setView('fomo-warning')} icon={ArrowRight}>Start with ₹500/month</Button>
  </div>
);

const FomoWarningView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-12">
    <div className="text-center space-y-6">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-tertiary-container/20 relative">
        <Timer className="w-10 h-10 text-tertiary" />
        <div className="absolute inset-0 rounded-full border-2 border-tertiary/30 animate-pulse" />
      </div>
      <h1 className="font-headline text-5xl font-bold tracking-tight text-tertiary">
        Wait, take 2 mins!
      </h1>
      <p className="text-on-surface-variant max-w-xs mx-auto">
        You're investing fast. Did you know this fund has <span className="text-tertiary font-bold underline decoration-tertiary/30">high risk</span>?
      </p>
    </div>

    <div className="w-full space-y-4">
      <label className="group flex items-center p-5 bg-surface-container-low rounded-lg cursor-pointer transition-all hover:bg-surface-container-high border border-outline-variant/5">
        <input type="checkbox" className="h-6 w-6 rounded-md bg-surface-container-highest border-none checked:bg-primary" />
        <span className="ml-4 font-medium text-lg text-on-surface group-hover:text-primary transition-colors">I know what this stock does</span>
      </label>
      <label className="group flex items-center p-5 bg-surface-container-low rounded-lg cursor-pointer transition-all hover:bg-surface-container-high border border-outline-variant/5">
        <input type="checkbox" className="h-6 w-6 rounded-md bg-surface-container-highest border-none checked:bg-primary" />
        <span className="ml-4 font-medium text-lg text-on-surface group-hover:text-primary transition-colors">I'm okay with a loss of ₹1,000</span>
      </label>
    </div>

    <div className="p-6 rounded-xl bg-secondary-container/10 border border-secondary/10 flex items-start gap-4">
      <Lightbulb className="w-6 h-6 text-secondary shrink-0" />
      <div>
        <h3 className="font-headline text-secondary font-bold mb-1">Risk Insight</h3>
        <p className="text-sm text-on-secondary-container leading-relaxed">
          84% of high-volatility investments lose value within the first 48 hours. Taking a moment reduces emotional bias by 40%.
        </p>
      </div>
    </div>

    <div className="w-full space-y-4">
      <Button variant="secondary" onClick={() => setView('dashboard')} icon={ShieldCheck}>See safer option</Button>
      <button onClick={() => setView('virtual-portfolio')} className="w-full py-4 text-on-surface-variant font-medium text-base hover:text-on-surface transition-colors">
        Continue anyway
      </button>
    </div>
  </div>
);

const VirtualPortfolioView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="space-y-10">
    <section>
      <div className="flex items-center gap-2 mb-2">
        <FlaskConical className="w-4 h-4 text-secondary fill-current" />
        <span className="text-secondary font-headline text-xs uppercase tracking-[0.2em] font-bold">Sandbox Mode</span>
      </div>
      <h1 className="font-headline text-4xl font-bold text-on-surface tracking-tight mb-1">Virtual Portfolio</h1>
      <p className="text-on-surface-variant font-medium">Risk-free practice with real-time data.</p>
    </section>

    <div className="grid grid-cols-1 gap-6">
      <div className="bg-surface-container-low rounded-lg p-8 relative overflow-hidden group">
        <p className="text-on-surface-variant font-headline text-sm uppercase tracking-widest mb-2">Total Balance</p>
        <div className="flex items-baseline gap-2 mb-6">
          <span className="font-headline text-5xl font-bold tracking-tighter">₹1,00,000</span>
          <span className="text-primary font-bold text-sm">Virtual</span>
        </div>
        <div className="bg-surface-container-high/40 rounded-xl p-4 border border-outline-variant/10">
          <p className="text-on-surface-variant text-sm mb-1">Weekly Performance</p>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold text-lg">+₹150</span>
            <span className="text-on-surface-variant/60 text-xs font-medium">— "You made enough for a coffee!" ☕</span>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-low rounded-lg p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-on-surface-variant font-headline text-sm uppercase tracking-widest mb-1">Growth Trend</p>
            <p className="text-primary font-bold text-xs">+0.15% this week</p>
          </div>
          <div className="flex gap-1 items-center">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] text-on-surface-variant font-bold uppercase">Live</span>
          </div>
        </div>
        <div className="h-32 w-full flex items-end gap-1">
          {[20, 35, 25, 45, 55, 70, 65, 80, 90].map((h, i) => (
            <div key={i} className="flex-1 bg-primary/20 rounded-t-sm relative group" style={{ height: `${h}%` }}>
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-sm" />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter opacity-40">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
          <span>Today</span>
        </div>
      </div>
    </div>

    <section className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="font-headline text-xl font-bold tracking-tight">Active Simulations</h2>
        <button className="text-secondary text-sm font-bold flex items-center gap-1">
          See All <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-4">
        <div onClick={() => setView('pro-detail')} className="bg-surface-container-high/40 rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center border border-outline-variant/10 group-hover:scale-110 transition-transform">
              <Wallet className="w-6 h-6 text-primary fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-on-surface">NIFTY 50 Index</h3>
              <p className="text-xs text-on-surface-variant font-medium">Practice Order • 2 Units</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-on-surface tracking-tight">₹48,230.50</p>
            <p className="text-xs text-primary font-bold">+1.2%</p>
          </div>
        </div>

        <div className="bg-surface-container-high/40 rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-surface-container-high transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center border border-outline-variant/10 group-hover:scale-110 transition-transform">
              <Bitcoin className="w-6 h-6 text-secondary fill-current" />
            </div>
            <div>
              <h3 className="font-bold text-on-surface">Digital Gold</h3>
              <p className="text-xs text-on-surface-variant font-medium">Practice Order • 10g</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-on-surface tracking-tight">₹62,100.00</p>
            <p className="text-xs text-error font-bold">-0.4%</p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-secondary-container/20 rounded-lg p-6 border border-secondary/10 relative overflow-hidden">
      <h4 className="font-headline font-bold text-secondary mb-2">Ready to test a strategy?</h4>
      <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">Your virtual ₹1,00,000 is ready. Try placing a "Paper Trade" on any stock to see how it performs without losing a single real rupee.</p>
      <Button variant="secondary" className="py-3 text-sm w-fit px-8">Start New Simulation</Button>
    </section>
  </div>
);

const ProfileView = ({ setView, userState }: { setView: (v: View) => void, userState: UserState }) => (
  <div className="space-y-10">
    <section className="space-y-2">
      <h1 className="font-headline text-5xl font-bold tracking-tight leading-tight">Your Investing Journey</h1>
      <p className="text-secondary font-medium tracking-wide">Current Level: The Calm Investor</p>
    </section>

    <div className="surface-container-low rounded-lg p-8 border border-white/5 relative overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">Learning completion</span>
          <div className="text-5xl font-headline font-bold">45%</div>
        </div>
        <div className="text-right">
          <span className="text-secondary text-sm font-medium italic">"You're doing great! Keep going to unlock the next level."</span>
        </div>
      </div>
      <ProgressBar progress={45} />
      <div className="mt-4 flex justify-between text-[10px] font-bold uppercase tracking-tighter text-outline">
        <span>Lvl 1: Starter</span>
        <span className="text-primary-fixed">Lvl 2: The Calm Investor</span>
        <span>Lvl 3: Alpha Hunter</span>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="surface-container-high rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
          <Leaf className="w-8 h-8 text-primary fill-current" />
        </div>
        <h3 className="font-headline font-bold text-sm">First SIP</h3>
        <p className="text-[10px] text-outline leading-tight">Planted the seed of wealth</p>
      </div>
      <div className="surface-container-high rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
          <School className="w-8 h-8 text-secondary fill-current" />
        </div>
        <h3 className="font-headline font-bold text-sm">7-Day Learner</h3>
        <p className="text-[10px] text-outline leading-tight">Knowledge streak active</p>
      </div>
      <div className="col-span-2 surface-container-low rounded-lg p-6 flex items-center gap-6 border border-primary/10">
        <div className="w-20 h-20 shrink-0 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-[0_0_20px_rgba(87,238,134,0.3)]">
          <ShieldCheck className="w-10 h-10 text-on-primary fill-current" />
        </div>
        <div className="space-y-1">
          <h3 className="font-headline font-bold text-lg text-primary">Risk Master</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">Perfect portfolio balance achieved across 5 sectors.</p>
        </div>
      </div>
    </div>

    <section className="space-y-6">
      <h2 className="font-headline text-xl font-bold flex items-center gap-2">
        <CheckCircle className="w-6 h-6 text-primary" />
        Next Milestones
      </h2>
      <div className="space-y-4">
        <div className="bg-surface-container-high/40 rounded-lg p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center">
              <Lock className="w-5 h-5 text-outline opacity-40" />
            </div>
            <div>
              <p className="font-bold text-sm">Compound King</p>
              <p className="text-xs text-outline">Reinvest dividends 3 times</p>
            </div>
          </div>
          <div className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">0/3</div>
        </div>
        <div className="bg-surface-container-high/40 rounded-lg p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center">
              <Lock className="w-5 h-5 text-outline opacity-40" />
            </div>
            <div>
              <p className="font-bold text-sm">Diversification Guru</p>
              <p className="text-xs text-outline">Invest in 3 different asset classes</p>
            </div>
          </div>
          <div className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">1/3</div>
        </div>
      </div>
    </section>

    <section className="relative h-48 rounded-lg overflow-hidden flex items-end p-6">
      <img 
        src="https://picsum.photos/seed/journey/600/300" 
        alt="Journey" 
        className="absolute inset-0 w-full h-full object-cover -z-10"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent -z-10" />
      <div className="w-full flex justify-between items-center">
        <div>
          <h4 className="font-headline font-bold text-xl leading-tight text-white">Unlock Level 3</h4>
          <p className="text-xs text-white/70">Complete your first Stock Analysis</p>
        </div>
        <Button className="w-fit px-6 py-3 text-sm">Start Now</Button>
      </div>
    </section>
  </div>
);

const ProDetailView = ({ setView }: { setView: (v: View) => void }) => (
  <div className="space-y-10">
    <section className="space-y-4">
      <div className="flex justify-between items-start">
        <span className="text-secondary font-label text-[10px] font-bold uppercase tracking-[0.2em]">High Growth Tech</span>
        <Heart className="w-6 h-6 text-on-surface-variant" />
      </div>
      <h1 className="font-headline text-5xl font-bold tracking-tighter text-on-surface leading-none">Quantum AI <br />Cloud Index</h1>
      <p className="text-on-surface-variant text-lg font-light">Diversified exposure to tier-1 computing infrastructure.</p>
    </section>

    <section className="relative">
      <div className="h-64 w-full bg-surface-container-low rounded-lg overflow-hidden flex items-end">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
        <div className="w-full h-full p-8 flex flex-col justify-between">
          <div className="flex justify-end">
            <div className="glass-panel rounded-xl p-4 border border-primary/20 glow-edge">
              <span className="block text-[10px] uppercase font-bold text-primary mb-1">Current Yield</span>
              <span className="text-2xl font-headline font-bold text-on-surface">+24.8%</span>
            </div>
          </div>
          <div className="h-24 w-full flex items-end gap-1">
            {[10, 15, 12, 25, 35, 45, 30, 50, 65, 55, 80].map((h, i) => (
              <div key={i} className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between mt-4">
        <div className="flex gap-2">
          {['1D', '1M', '1Y', 'ALL'].map(t => (
            <span key={t} className={`px-3 py-1 rounded-full text-[10px] font-bold ${t === '1M' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface'}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="text-right">
          <p className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">NAV</p>
          <p className="text-on-surface font-headline font-bold">₹142.82</p>
        </div>
      </div>
    </section>

    <section className="p-5 bg-error-container/20 rounded-lg border border-error/10 flex gap-4 items-center">
      <Info className="w-8 h-8 text-error" />
      <div>
        <p className="text-error font-bold text-sm">Mismatch Detected</p>
        <p className="text-on-error-container text-xs opacity-80">This is higher risk than your current profile settings.</p>
      </div>
    </section>

    <section className="grid grid-cols-2 gap-4">
      <div className="bg-surface-container-low p-6 rounded-lg">
        <span className="text-secondary font-bold text-[10px] uppercase tracking-widest block mb-4">Risk Rating</span>
        <div className="flex items-center gap-1 mb-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= 3 ? 'bg-primary' : 'bg-surface-container-highest'}`} />
          ))}
        </div>
        <p className="text-on-surface font-headline font-bold text-xl leading-none">Medium-High</p>
      </div>
      <div className="bg-surface-container-low p-6 rounded-lg">
        <span className="text-secondary font-bold text-[10px] uppercase tracking-widest block mb-4">Min Investment</span>
        <p className="text-on-surface font-headline font-bold text-3xl leading-none">₹500</p>
        <p className="text-on-surface-variant text-xs mt-1">Start small, grow big</p>
      </div>
      <div className="col-span-2 bg-secondary-container/10 p-6 rounded-lg border border-secondary/5 flex justify-between items-center">
        <div>
          <span className="text-secondary font-bold text-[10px] uppercase tracking-widest block mb-1">Exit Load</span>
          <p className="text-on-surface font-headline font-bold text-2xl">0% after 30 days</p>
        </div>
        <Lock className="w-8 h-8 text-secondary opacity-40" />
      </div>
    </section>

    <div className="flex gap-4 pb-10">
      <Button variant="secondary" className="flex-1">Save</Button>
      <Button className="flex-[3]">Invest Now</Button>
    </div>
  </div>
);
