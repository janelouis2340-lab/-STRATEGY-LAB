import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Shield, Clock, Calendar, CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const steps = [
  { icon: CheckCircle, text: "Submit your application (5–10 min)" },
  { icon: Clock, text: "Reviewed within 48 hours" },
  { icon: Calendar, text: "Schedule your 30–45 min diagnostic session" },
];

const Apply = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    script.onload = () => setIsLoaded(true);
    document.body.appendChild(script);
  }, []);

  return (
    <Layout>
      <section className="min-h-screen bg-background relative overflow-hidden py-16 md:py-24">
        {/* Enhanced background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(168_50%_20%_/_0.03),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(168_50%_20%_/_0.03),_transparent_50%)]" />
        
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,_hsl(168_50%_20%_/_0.03)_1px,_transparent_1px),linear-gradient(to_bottom,_hsl(168_50%_20%_/_0.03)_1px,_transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6">
          {/* Centered Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Limited to 10 founders per month
              <Sparkles className="w-4 h-4" />
            </motion.span>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            >
              Apply for Your{' '}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                  Business Diagnostic
                </span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/10 -z-10 rounded-full" />
              </span>
              <span className="block">Session</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              We'll analyze your growth bottlenecks, acquisition gaps, and revenue leaks.
              Only serious founders scaling to the next level should apply.
            </motion.p>
          </motion.div>

          {/* Centered Process Steps */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 mb-12"
          >
            {steps.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3 px-4 py-2 bg-card rounded-xl border border-primary/5"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm text-foreground/80">
                  {item.text}
                </span>
                {i < steps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-muted-foreground hidden md:block" />
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Centered Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative w-full max-w-3xl mx-auto"
          >
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
            
            {/* Form Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-primary/10 bg-card">
              {/* Card header */}
              <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 px-6 py-4 border-b border-primary/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary/30" />
                    <div className="w-3 h-3 rounded-full bg-primary/20" />
                    <div className="w-3 h-3 rounded-full bg-primary/10" />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Business Diagnostic Application
                  </span>
                </div>
              </div>

              {/* Tally Form */}
              <div className="relative">
                {!isLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-card">
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                      <p className="text-muted-foreground">Loading application form...</p>
                    </div>
                  </div>
                )}
                <iframe
                  data-tally-src="https://tally.so/r/PdA1q5?transparentBackground=1"
                  width="100%"
                  height="750"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title="Business Diagnostic Survey"
                  className={`w-full transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onLoad={() => setIsLoaded(true)}
                ></iframe>
              </div>
            </div>

            {/* Trust indicators below form */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-8"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                100% confidential
              </div>
              <div className="w-1 h-1 rounded-full bg-primary/20" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                No obligation
              </div>
              <div className="w-1 h-1 rounded-full bg-primary/20" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 text-primary" />
                Free diagnostic
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-center mt-12"
          >
            <p className="text-sm text-muted-foreground">
              ⏱️ Applications close when we reach capacity.{' '}
              <span className="text-primary font-medium">10 spots remaining this month</span>
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;