
import React from 'react';

interface SignupProps {
  onSwitch: () => void;
  onSignup: () => void;
}

const Signup: React.FC<SignupProps> = ({ onSwitch, onSignup }) => {
  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-black to-black -z-10"></div>
      
      <div className="w-full max-w-lg bg-slate-900 border border-orange-500/20 rounded-[40px] p-10 md:p-12 space-y-8 shadow-2xl animate-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <div className="text-4xl">🚀</div>
          <h1 className="text-3xl font-black">Begin Your Future</h1>
          <p className="text-slate-400 text-sm">Create your AI-powered career profile in seconds.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-orange-500 ml-1">First Name</label>
            <input 
              type="text" 
              placeholder="John"
              className="w-full bg-black border border-slate-800 rounded-2xl py-4 px-6 focus:border-orange-500 outline-none transition-all text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-orange-500 ml-1">Last Name</label>
            <input 
              type="text" 
              placeholder="Doe"
              className="w-full bg-black border border-slate-800 rounded-2xl py-4 px-6 focus:border-orange-500 outline-none transition-all text-white"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-orange-500 ml-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com"
              className="w-full bg-black border border-slate-800 rounded-2xl py-4 px-6 focus:border-orange-500 outline-none transition-all text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-orange-500 ml-1">Create Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-black border border-slate-800 rounded-2xl py-4 px-6 focus:border-orange-500 outline-none transition-all text-white"
            />
          </div>

          <div className="flex items-start gap-3 px-1">
            <input type="checkbox" className="mt-1 accent-orange-500" id="terms" />
            <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed">
              I agree to the <span className="text-orange-500 font-bold">Terms of Service</span> and acknowledge the <span className="text-orange-500 font-bold">Privacy Policy</span>.
            </label>
          </div>

          <button 
            onClick={onSignup}
            className="w-full py-4 bg-orange-600 text-white rounded-2xl font-bold shadow-xl hover:bg-orange-700 transition-all hover:scale-[1.02] active:scale-95"
          >
            Create Your DNA Profile
          </button>
        </div>

        <p className="text-center text-sm text-slate-500">
          Already have an account? 
          <button onClick={onSwitch} className="text-orange-500 font-bold ml-1 hover:underline">Sign In Instead</button>
        </p>
      </div>
    </div>
  );
};

export default Signup;
