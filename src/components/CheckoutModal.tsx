import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Copy, Loader2, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Plugin {
  name: string;
  price: string;
  zip_url?: string;
}

interface CheckoutModalProps {
  plugin: Plugin | null;
  onClose: () => void;
}

const BKASH_NUMBER = "01759960411";
const NAGAD_NUMBER = "01735484800";

const CheckoutModal = ({ plugin, onClose }: CheckoutModalProps) => {
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [paymentMethod, setPaymentMethod] = useState<"bKash" | "Nagad">("bKash");
  const [form, setForm] = useState({ name: "", email: "", phone: "", transactionId: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Auto-fill name & email from logged-in user's profile
  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        try {
          const res = await fetch(`/api/profiles/${user.id}`);
          if (res.ok) {
            const profile = await res.json();
            setForm(f => ({
              ...f,
              name: profile.full_name || "",
              email: profile.email || user.email || "",
              phone: profile.phone || "",
            }));
          } else {
            setForm(f => ({ ...f, email: user.email || "" }));
          }
        } catch {
          setForm(f => ({ ...f, email: user.email || "" }));
        }
      }
    };
    fetchProfile();
  }, []);

  if (!plugin) return null;

  const activeNumber = paymentMethod === "bKash" ? BKASH_NUMBER : NAGAD_NUMBER;

  const copyNumber = () => {
    navigator.clipboard.writeText(activeNumber);
    toast({ title: "Copied!", description: `${paymentMethod} number copied.` });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 11) e.phone = "Valid phone required";
    if (!form.transactionId.trim()) e.transactionId = "Transaction ID required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Please login first");

      const amount = parseFloat(plugin.price.replace(/[^\d.]/g, "")) || 0;

      // Save order via API
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          plugin_name: plugin.name,
          amount,
          payment_method: paymentMethod,
          transaction_id: form.transactionId.trim(),
          status: "pending",
        }),
      });
      if (!orderRes.ok) {
        const err = await orderRes.json();
        throw new Error(err.error || "Failed to save order");
      }

      // Send notification email
      fetch("/api/plugin-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          pluginName: plugin.name,
          pluginPrice: plugin.price,
          paymentMethod,
          transactionId: form.transactionId.trim(),
        }),
      }).catch(console.error);

      setStep(3);
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Something went wrong.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative z-10 w-full max-w-lg bg-card border border-border rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card/80">
            <div>
              <h2 className="font-heading font-bold text-foreground text-lg">Checkout</h2>
              <p className="text-xs text-muted-foreground">{plugin.name} — {plugin.price}</p>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 max-h-[80vh] overflow-y-auto">
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Order Received!</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে। Payment verify করার পর আপনার <strong className="text-foreground">Dashboard</strong>-এ plugin download option পেয়ে যাবেন।
                </p>
                <Button onClick={onClose} className="rounded-full px-8">Close</Button>
              </motion.div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">Payment Method বেছে নিন:</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["bKash", "Nagad"] as const).map((method) => (
                      <button
                        key={method}
                        onClick={() => setPaymentMethod(method)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 ${
                          paymentMethod === method
                            ? "border-primary bg-primary/10"
                            : "border-border bg-card hover:border-primary/40"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-primary-foreground text-xs ${
                          method === "bKash" ? "bg-destructive" : "bg-primary"
                        }`}>
                          {method === "bKash" ? "bK" : "Na"}
                        </div>
                        <span className="font-semibold text-foreground">{method}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Smartphone className="w-4 h-4 text-primary" />
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{paymentMethod} Number (Send Money)</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-heading font-bold text-foreground tracking-wider">{activeNumber}</span>
                    <button
                      onClick={copyNumber}
                      className="flex items-center gap-1.5 text-xs text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </button>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground">Amount to Send</p>
                    <p className="text-2xl font-heading font-bold text-primary">{plugin.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">License</p>
                    <p className="text-sm font-semibold text-foreground">Original Licensed</p>
                  </div>
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-500/90">
                  <strong>📱 Steps:</strong> {paymentMethod} অ্যাপ খুলুন → Send Money → উপরের নম্বরে <strong>{plugin.price}</strong> পাঠান → Transaction ID সেভ করুন।
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className="w-full rounded-xl bg-primary text-primary-foreground font-semibold py-5"
                >
                  Payment করেছি, এগিয়ে যান →
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm font-semibold text-foreground">আপনার তথ্য ও Transaction ID দিন:</p>

                {[
                  { key: "name", label: "Your Name", placeholder: "Manishankar", type: "text" },
                  { key: "email", label: "Email Address", placeholder: "you@email.com", type: "email" },
                  { key: "phone", label: "Phone Number", placeholder: "01XXXXXXXXX", type: "tel" },
                  { key: "transactionId", label: `${paymentMethod} Transaction ID`, placeholder: "8FG3HJ2K...", type: "text" },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, [key]: e.target.value }));
                        setErrors((er) => ({ ...er, [key]: "" }));
                      }}
                      className={`w-full bg-background border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-primary ${
                        errors[key] ? "border-destructive" : "border-border"
                      }`}
                    />
                    {errors[key] && <p className="text-xs text-destructive mt-1">{errors[key]}</p>}
                  </div>
                ))}

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl" disabled={loading}>
                    ← Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1 rounded-xl bg-primary text-primary-foreground font-semibold"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </span>
                    ) : "Submit Order ✓"}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {step !== 3 && (
            <div className="px-6 py-3 border-t border-border flex items-center gap-2">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full flex-1 transition-all ${step >= s ? "bg-primary" : "bg-border"}`}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CheckoutModal;
