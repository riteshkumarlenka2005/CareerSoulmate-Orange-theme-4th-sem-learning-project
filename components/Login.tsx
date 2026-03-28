
import React from 'react';

interface LoginProps {
  onSwitch: () => void;
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onSwitch, onLogin }) => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-black to-black -z-10"></div>
      
      <div className="w-full max-w-md bg-slate-900 border border-orange-500/20 rounded-[40px] p-10 space-y-8 shadow-2xl animate-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <div className="text-4xl">🌱</div>
          <h1 className="text-3xl font-black">Welcome Back</h1>
          <p className="text-slate-400 text-sm">Continue your journey to clarity.</p>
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
            <div className="flex justify-between">
              <label className="text-xs font-bold uppercase tracking-widest text-orange-500 ml-1">Password</label>
              <button className="text-[10px] text-slate-500 hover:text-orange-400 font-bold uppercase tracking-widest">Forgot Password?</button>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-black border border-slate-800 rounded-2xl py-4 px-6 focus:border-orange-500 outline-none transition-all text-white"
            />
          </div>

          <button 
            onClick={onLogin}
            className="w-full py-4 bg-orange-600 text-white rounded-2xl font-bold shadow-xl hover:bg-orange-700 transition-all hover:scale-[1.02] active:scale-95"
          >
            Login Securely
          </button>
        </div>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
          <div className="relative flex justify-center text-xs"><span className="bg-slate-900 px-4 text-slate-500 uppercase tracking-widest">OR</span></div>
        </div>

        <button className="w-full py-4 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-200 transition-all">
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
          Sign in with Google
        </button>

        <p className="text-center text-sm text-slate-500">
          New to CareerSoulmate? 
          <button onClick={onSwitch} className="text-orange-500 font-bold ml-1 hover:underline">Create Account</button>
        </p>
      </div>
    </div>
  );
};

export default Login;
