import React from 'react';

export const HeroCard: React.FC<{ children: React.ReactNode; className?: string; title?: string; action?: React.ReactNode }> = ({ children, className = "", title, action }) => (
  <div className={`bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-4 shadow-lg ${className}`}>
    {(title || action) && (
      <div className="flex justify-between items-center mb-3 pb-2 border-b border-neutral-800">
        {title && <h3 className="font-bold text-red-500 uppercase tracking-wider text-sm">{title}</h3>}
        {action}
      </div>
    )}
    {children}
  </div>
);

export const Button: React.FC<{ onClick?: () => void; children: React.ReactNode; variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'google'; className?: string }> = ({ onClick, children, variant = 'primary', className = "" }) => {
  const base = "py-3 px-4 rounded-lg font-bold text-sm transition-all active:scale-95 flex justify-center items-center gap-2";
  const variants = {
    primary: "bg-red-700 hover:bg-red-600 text-white shadow-red-900/20 shadow-lg",
    secondary: "bg-neutral-800 hover:bg-neutral-700 text-neutral-200",
    danger: "bg-red-950/50 text-red-500 border border-red-900/50 hover:bg-red-900/20",
    outline: "border border-neutral-700 text-neutral-400 hover:border-neutral-500 hover:text-white",
    google: "bg-white text-black hover:bg-neutral-200"
  };
  return <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>{children}</button>;
};