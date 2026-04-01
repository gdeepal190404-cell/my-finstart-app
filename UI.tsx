import React from "react";
import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  active?: boolean;
}

export const Card = ({ children, className = "", onClick, active }: CardProps) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`group relative flex items-center p-6 bg-surface-container-low rounded-lg transition-all duration-300 text-left border ${
      active 
        ? "border-primary/50 shadow-[0_0_30px_rgba(87,238,134,0.1)] bg-surface-container-high" 
        : "border-secondary/5 hover:border-secondary/30 secondary-glow"
    } ${className}`}
  >
    {children}
  </motion.button>
);

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'glass';
  icon?: LucideIcon;
}

export const Button = ({ children, onClick, className = "", variant = 'primary', icon: Icon }: ButtonProps) => {
  const variants = {
    primary: "primary-gradient text-on-primary-fixed-variant shadow-[0_0_20px_rgba(87,238,134,0.3)]",
    secondary: "bg-surface-container-high text-primary border border-outline-variant/10",
    glass: "glass-panel border border-outline-variant/15 text-secondary hover:bg-surface-container-high"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full py-5 rounded-xl font-headline font-bold text-lg flex items-center justify-center gap-3 transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {Icon && <Icon className="w-5 h-5" />}
    </motion.button>
  );
};

export const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden relative">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      className="h-full bg-primary glow-track rounded-full absolute top-0 left-0"
    />
  </div>
);
