import React from "react";
import { motion } from "motion/react";
import { Home, School, Landmark, User, Bell } from "lucide-react";
import { View, UserState } from "../types";

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
  userState: UserState;
}

export const Layout = ({ children, currentView, setView, userState }: LayoutProps) => {
  const isAuthFlow = ['onboarding', 'risk-quiz', 'result', 'fomo-warning'].includes(currentView);

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-6 py-6 bg-surface/80 backdrop-blur-md">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isAuthFlow && (
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/30 overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/user/100/100" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-surface flex items-center justify-center">
                  <span className="text-[8px] font-bold text-on-primary">{userState.streak}</span>
                </div>
              </div>
            )}
            <span 
              className="font-headline font-bold text-primary tracking-tighter text-2xl cursor-pointer"
              onClick={() => setView('dashboard')}
            >
              FinStart
            </span>
          </div>

          <div className="flex items-center gap-4">
            {userState.isPro && (
              <button className="bg-secondary-container/20 text-secondary px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase border border-secondary/20">
                PRO
              </button>
            )}
            {!isAuthFlow && <Bell className="w-5 h-5 text-on-surface-variant cursor-pointer" />}
            {isAuthFlow && (
              <span className="font-label text-secondary text-sm font-bold tracking-widest uppercase">
                Step {userState.currentStep}/{userState.totalSteps}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-24 pb-32 px-6 max-w-md mx-auto w-full">
        {children}
      </main>

      {/* Bottom Nav */}
      {!isAuthFlow && (
        <nav className="fixed bottom-0 left-0 w-full h-24 bg-surface-container/60 backdrop-blur-xl flex justify-around items-center px-4 pb-4 z-50 rounded-t-[2rem] shadow-[0px_-24px_48px_rgba(0,0,0,0.4)]">
          <NavItem 
            icon={Home} 
            label="Home" 
            active={currentView === 'dashboard'} 
            onClick={() => setView('dashboard')} 
          />
          <NavItem 
            icon={School} 
            label="Learn" 
            active={currentView === 'learning'} 
            onClick={() => setView('learning')} 
          />
          <NavItem 
            icon={Landmark} 
            label="Invest" 
            active={currentView === 'virtual-portfolio' || currentView === 'investment-detail' || currentView === 'pro-detail'} 
            onClick={() => setView('virtual-portfolio')} 
          />
          <NavItem 
            icon={User} 
            label="Profile" 
            active={currentView === 'profile'} 
            onClick={() => setView('profile')} 
          />
        </nav>
      )}

      {/* Decorative Glows */}
      <div className="fixed -bottom-24 -right-24 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="fixed top-1/2 -left-24 w-64 h-64 bg-secondary/5 blur-[100px] rounded-full pointer-events-none -z-10" />
    </div>
  );
};

const NavItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`flex flex-col items-center justify-center transition-all duration-300 ${
      active 
        ? "bg-primary text-on-primary rounded-full px-6 py-2 shadow-[0_0_15px_rgba(87,238,134,0.4)]" 
        : "text-secondary opacity-60 hover:text-primary hover:opacity-100"
    }`}
  >
    <Icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} />
    <span className="font-body text-[10px] font-bold uppercase tracking-widest mt-1">{label}</span>
  </motion.button>
);
