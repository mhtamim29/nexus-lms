import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Rocket, Github, Chrome } from 'lucide-react';
import { Button, Input } from '@/src/components/ui/Primitives';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-20">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md space-y-12"
      >
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center justify-center p-3 bg-white border border-[#E5E5E5] rounded-xl shadow-sm mb-4">
            <Rocket className="w-8 h-8" />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight">{isLogin ? 'Welcome back' : 'Create your account'}</h1>
          <p className="text-sm text-[#666666]">Enter your details to access the Nexus LMS platform.</p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Button variant="secondary" className="w-full gap-2">
               <Chrome className="w-4 h-4" /> Google
            </Button>
            <Button variant="secondary" className="w-full gap-2 text-white bg-[#24292F] border-0 hover:bg-[#24292F]/90">
               <Github className="w-4 h-4 text-white" /> Github
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#E5E5E5]"></span>
            </div>
            <div className="relative flex justify-center text-[10px] items-center font-bold uppercase tracking-widest">
              <span className="bg-[#FAFAFA] px-4 text-[#A3A3A3]">Or continue with email</span>
            </div>
          </div>

          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); navigate('/student'); }}>
            {!isLogin && <Input label="Full Name" placeholder="Jane Doe" required />}
            <Input label="Email Address" type="email" placeholder="jane@example.com" required />
            <Input label="Password" type="password" placeholder="••••••••" required />
            {isLogin && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</button>
              </div>
            )}
            <Button type="submit" className="w-full py-6 font-bold" size="lg">
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <p className="text-center text-xs text-[#666666]">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="font-bold text-[#0F0F0F] hover:underline"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>

        <div className="text-center pt-8 border-t border-[#E5E5E5]">
          <p className="text-[10px] text-[#A3A3A3] leading-relaxed max-w-xs mx-auto">
            By continuing, you agree to Nexus LMS's <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
