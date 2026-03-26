import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Zap } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useRecordSignup } from "../hooks/useQueries";

export function SignupSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const { mutate, isPending, isSuccess } = useRecordSignup();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    mutate(email, {
      onSuccess: () => {
        toast.success("You're on the list! 🚀 We'll be in touch soon.");
        setEmail("");
      },
      onError: () => {
        toast.error("Something went wrong. Please try again.");
      },
    });
  };

  return (
    <section id="signup" className="relative py-24" data-ocid="signup.section">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[oklch(0.60_0.25_280)] opacity-[0.1] blur-[100px]" />
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-12 border border-[oklch(0.60_0.25_280)]/30 relative overflow-hidden"
        >
          {/* Glow orb inside card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full bg-[oklch(0.60_0.25_280)] opacity-[0.15] blur-[60px] pointer-events-none" />

          <div className="relative z-10">
            <div className="w-16 h-16 rounded-2xl gradient-btn flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-white" fill="white" />
            </div>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground mb-4">
              Start Your <span className="gradient-text">Viral Empire</span>{" "}
              Today
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join 50,000+ creators building passive income with AI-powered
              faceless channels. Free to start. No camera needed.
            </p>

            {isSuccess ? (
              <div
                className="text-center py-4"
                data-ocid="signup.success_state"
              >
                <span className="text-2xl">🎉</span>
                <p className="text-foreground font-semibold mt-2">
                  You're on the list!
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  We'll notify you when your account is ready.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white/5 border-border/40 text-foreground placeholder:text-muted-foreground rounded-full px-5"
                  data-ocid="signup.input"
                />
                <Button
                  type="submit"
                  disabled={isPending}
                  className="gradient-btn text-white font-bold rounded-full px-8 border-0 whitespace-nowrap hover:scale-105 transition-transform"
                  data-ocid="signup.submit_button"
                >
                  {isPending ? "Joining..." : "Get Started Free"}
                </Button>
              </form>
            )}
            <p className="text-xs text-muted-foreground mt-4">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
