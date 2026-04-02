import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [countdown, setCountdown] = useState(0);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [form, setForm] = useState({
    email: "",
    password: "",
    fullName: "",
  });

  const startCountdown = () => {
    setCountdown(60);
    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current!);
          countdownRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });
        if (error) throw error;
        toast({ title: "Welcome back!", description: "Logged in successfully." });
        onSuccess?.();
        onClose();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            data: {
              full_name: form.fullName,
            },
          },
        });
        if (error) throw error;

        // If user already exists but unconfirmed, identities will be empty
        // In that case, resend the OTP
        if (data.user && data.user.identities && data.user.identities.length === 0) {
          const { error: resendError } = await supabase.auth.resend({
            type: "signup",
            email: form.email,
          });
          if (resendError) throw resendError;
        }

        setSignupEmail(form.email);
        setShowOtp(true);
        startCountdown();
        toast({
          title: "OTP পাঠানো হয়েছে!",
          description: "আপনার ইমেইলে কোড পাঠানো হয়েছে।",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) throw error;
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const OTP_LENGTH = 8;

  const handleVerifyOtp = async () => {
    if (otpValue.length !== OTP_LENGTH) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: signupEmail,
        token: otpValue,
        type: "signup",
      });
      if (error) throw error;
      toast({
        title: "ভেরিফিকেশন সফল!",
        description: "আপনার অ্যাকাউন্ট ভেরিফাই হয়ে গেছে।",
      });
      setShowOtp(false);
      setOtpValue("");
      onSuccess?.();
      onClose();
    } catch (error: any) {
      const isExpired = error.message?.toLowerCase().includes("expired") || error.message?.toLowerCase().includes("invalid");
      if (isExpired) {
        toast({
          title: "কোডের মেয়াদ শেষ হয়ে গেছে",
          description: "নতুন কোড পাঠানো হচ্ছে...",
          variant: "destructive",
        });
        setOtpValue("");
        // Auto resend new OTP
        try {
          await supabase.auth.resend({ type: "signup", email: signupEmail });
          startCountdown();
          toast({
            title: "নতুন কোড পাঠানো হয়েছে!",
            description: "আপনার ইমেইল চেক করুন।",
          });
        } catch { }
      } else {
        toast({
          title: "ভেরিফিকেশন ব্যর্থ",
          description: error.message,
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: signupEmail,
      });
      if (error) throw error;
      startCountdown();
      toast({
        title: "কোড পুনরায় পাঠানো হয়েছে!",
        description: "আপনার ইমেইল চেক করুন।",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setShowOtp(false);
    setOtpValue("");
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          className="relative z-10 w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="p-8">
            {showOtp ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-heading font-bold text-foreground">
                    OTP ভেরিফিকেশন
                  </h2>
                  <button
                    onClick={handleClose}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <p className="text-center text-muted-foreground text-sm mb-6">
                  <span className="font-medium text-foreground">{signupEmail}</span> এ পাঠানো {OTP_LENGTH}-digit কোডটি লিখুন
                </p>

                <div className="flex justify-center mb-6">
                  <div className="flex gap-2">
                    {Array.from({ length: OTP_LENGTH }, (_, i) => (
                      <input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={otpValue[i] || ""}
                        onChange={(e) => {
                          const digit = e.target.value.replace(/\D/g, "").slice(-1);
                          const arr = otpValue.padEnd(OTP_LENGTH, " ").split("");
                          arr[i] = digit || " ";
                          const newVal = arr.join("").replace(/ /g, "");
                          setOtpValue(newVal);
                          if (digit && i < OTP_LENGTH - 1) {
                            document.getElementById(`otp-${i + 1}`)?.focus();
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Backspace") {
                            e.preventDefault();
                            const arr = otpValue.padEnd(OTP_LENGTH, " ").split("");
                            if (arr[i].trim()) {
                              arr[i] = " ";
                              setOtpValue(arr.join("").replace(/ /g, ""));
                            } else if (i > 0) {
                              arr[i - 1] = " ";
                              setOtpValue(arr.join("").replace(/ /g, ""));
                              document.getElementById(`otp-${i - 1}`)?.focus();
                            }
                          }
                        }}
                        onPaste={(e) => {
                          e.preventDefault();
                          const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
                          setOtpValue(paste);
                          const focusIdx = Math.min(paste.length, OTP_LENGTH - 1);
                          document.getElementById(`otp-${focusIdx}`)?.focus();
                        }}
                        className="w-10 h-12 text-center text-lg font-bold bg-background border-2 border-border rounded-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                        autoFocus={i === 0}
                      />
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleVerifyOtp}
                  disabled={loading || otpValue.length !== OTP_LENGTH}
                  className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-6"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      ভেরিফাই করুন
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <div className="mt-4 text-center">
                  {countdown > 0 ? (
                    <span className="text-sm text-muted-foreground">
                      পুনরায় পাঠাতে অপেক্ষা করুন: <span className="font-bold text-primary">{countdown}s</span>
                    </span>
                  ) : (
                    <button
                      onClick={handleResendOtp}
                      disabled={loading}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      কোড পাননি? পুনরায় পাঠান
                    </button>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-heading font-bold text-foreground">
                    {isLogin ? "Login" : "Create Account"}
                  </h2>
                  <button
                    onClick={handleClose}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAuth} className="space-y-4">
                  {!isLogin && (
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-muted-foreground">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <Button
                    disabled={loading}
                    className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-6 mt-2"
                  >
                    {loading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        {isLogin ? "Login" : "Sign Up"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">Or continue with</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                <div className="mt-6">
                  <Button
                    onClick={handleGoogleAuth}
                    disabled={loading}
                    variant="outline"
                    className="w-full rounded-xl py-6 font-bold flex items-center justify-center gap-3 border-2 hover:bg-muted/50 transition-all"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Continue with Google
                  </Button>
                </div>

                <div className="mt-6 text-center">
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {isLogin
                      ? "Don't have an account? Sign up"
                      : "Already have an account? Login"}
                  </button>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AuthModal;
