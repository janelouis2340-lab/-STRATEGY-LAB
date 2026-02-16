import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckItem, CrossItem, CheckMutedItem } from "@/components/ListItems";
import { ArrowRight, Check, Star, Zap, Target, TrendingUp, Sparkles, Shield, Award, Users, BarChart3, Globe2, Rocket, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import { useRef } from "react";

// Enhanced animations
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, 
    y: 0,
    transition: { 
      delay: i * 0.1, 
      duration: 0.7, 
      ease: [0.215, 0.610, 0.355, 1.000] // Cubic bezier for smooth motion
    },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.215, 0.610, 0.355, 1.000] }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.215, 0.610, 0.355, 1.000] }
  }
};

const steps = [
  { num: 1, title: "Apply", desc: "Submit your information for review", icon: Zap, gradient: "from-amber-500 to-orange-500" },
  { num: 2, title: "We Review", desc: "Our team evaluates your fit", icon: Target, gradient: "from-blue-500 to-cyan-500" },
  { num: 3, title: "Diagnostic Call", desc: "30–45 min strategic session", icon: Star, gradient: "from-purple-500 to-pink-500" },
  { num: 4, title: "Next Steps", desc: "Clear action plan if we're a fit", icon: TrendingUp, gradient: "from-emerald-500 to-teal-500" },
];

const benefits = [
  { icon: Shield, title: "Expert Analysis", desc: "40+ years combined experience" },
  { icon: Award, title: "Proven Framework", desc: "Used by 500+ successful businesses" },
  { icon: Users, title: "Dedicated Support", desc: "Direct access to senior advisors" },
  { icon: BarChart3, title: "Data-Driven", desc: "Metrics that matter, not vanity numbers" },
];

const Index = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <Layout>
      {/* Enhanced Hero with Parallax */}
      <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>
          <motion.div 
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_50%_20%_/_0.3),_transparent_60%)]"
            style={{ opacity: heroOpacity }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36 w-full">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="text-center"
          >
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
                <Sparkles className="w-4 h-4" />
                Business Growth Advisory
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[1.1] mb-8 max-w-6xl mx-auto"
            >
              Transform Your Business{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Potential
                </span>
                <motion.div 
                  className="absolute -bottom-2 left-0 w-full h-3 bg-gold/20 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
              {" "}Into Reality
            </motion.h1>

            <motion.p
              initial="hidden" animate="visible" variants={fadeUp} custom={2}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Exclusive diagnostic sessions for established businesses ready to break through growth ceilings. 
              <span className="block mt-2 text-foreground/80">No fluff. Just clarity.</span>
            </motion.p>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/apply">
                <Button size="lg" className="group relative px-8 h-14 text-base font-semibold overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 group-hover:scale-105 transition-transform duration-300" />
                  <span className="relative flex items-center gap-2">
                    Apply for Review 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline" className="px-8 h-14 text-base font-semibold border-2 hover:bg-foreground/5">
                  View Pricing
                </Button>
              </Link>
            </motion.div>

            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} custom={4} 
              className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success" /> Selective acceptance
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success" /> 100% confidential
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success" /> Money-back guarantee
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex justify-center">
            <div className="w-1 h-2 bg-foreground/40 rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Benefits Bar */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced What You Get Section */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">The Program</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">What to Expect</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive analysis designed to uncover opportunities you might have missed
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div 
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0}
              className="group"
            >
              <div className="premium-card relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-40 h-40 bg-success/5 rounded-full blur-3xl group-hover:bg-success/10 transition-colors" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                      <Rocket className="w-6 h-6 text-success" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">What You Get</h3>
                  </div>
                  <ul className="space-y-5">
                    <CheckItem text="Comprehensive business audit across 12 key metrics" />
                    <CheckItem text="Identify hidden growth blockers and bottlenecks" />
                    <CheckItem text="Actionable feedback from industry experts" />
                    <CheckItem text="Custom growth strategy framework" />
                    <CheckItem text="Priority access to follow-up resources" />
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="group"
            >
              <div className="premium-card relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 w-40 h-40 bg-destructive/5 rounded-full blur-3xl group-hover:bg-destructive/10 transition-colors" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-destructive" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">What This Is Not</h3>
                  </div>
                  <ul className="space-y-5">
                    <CheckMutedItem text="Not a free consultation session" />
                    <CheckMutedItem text="Not instant magic solutions" />
                    <CrossItem text="Not for hobby or side projects" />
                    <CrossItem text="Not generic templated advice" />
                    <CrossItem text="Not a sales pitch for other services" />
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Is This For You */}
      <section className="py-28 bg-card relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">Qualification</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Is This For You?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We work with serious founders ready to scale. Here's who we're looking for:
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="premium-card border-success/20 hover:border-success/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-success" />
                </div>
                <h3 className="text-2xl font-bold text-success">Perfect Fit</h3>
              </div>
              <ul className="space-y-5">
                <CheckItem text="Established businesses with $500k+ revenue" />
                <CheckItem text="Founders seeking strategic clarity and direction" />
                <CheckItem text="Already investing in marketing and growth" />
                <CheckItem text="Ready to implement within 30 days" />
                <CheckItem text="Open to honest, direct feedback" />
              </ul>
            </motion.div>

            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              whileHover={{ y: -5 }}
              className="premium-card border-destructive/20 hover:border-destructive/40 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-2xl font-bold text-destructive">Not a Fit</h3>
              </div>
              <ul className="space-y-5">
                <CrossItem text="Exploring business ideas casually" />
                <CrossItem text="Seeking free advice without commitment" />
                <CrossItem text="Not ready to execute or take action" />
                <CrossItem text="Pre-revenue or early-stage startups" />
                <CrossItem text="Looking for quick fixes or shortcuts" />
              </ul>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">Not sure if you qualify?</p>
            <Link to="/apply">
              <Button variant="link" className="text-primary gap-2">
                Take our 2-minute assessment <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Process Timeline */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-card to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="label-tag mb-4 inline-block">Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Your Journey to Clarity</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A straightforward process designed to deliver maximum value in minimum time
            </p>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-24 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent hidden lg:block" />

            <div className="grid lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -5 }}
                  className="relative group"
                >
                  <div className="premium-card text-center pt-12 pb-8">
                    {/* Step Number */}
                    <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${step.gradient} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                        {step.num}
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                      <step.icon className={`w-7 h-7 text-primary`} />
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>

                    {/* Duration Badge */}
                    {step.num === 3 && (
                      <span className="absolute top-4 right-4 text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                        30-45 min
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Diagnostic Session */}
      <section className="py-28 bg-card relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_50%_20%_/_0.2),_transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">Deep Dive Analysis</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                The Diagnostic Session
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                A comprehensive 45-minute strategic deep dive where we analyze your business 
                from every angle and identify opportunities for immediate improvement.
              </p>

              <div className="space-y-4">
                {[
                  "Identify customer acquisition gaps and opportunities",
                  "Uncover operational inefficiencies affecting growth",
                  "Analyze competitive positioning and market fit",
                  "Review key metrics and performance indicators",
                  "Create actionable roadmap for next 90 days"
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-background/50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-success" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="premium-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Star className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">What You'll Discover</h3>
                  </div>

                  <ul className="space-y-6">
                    {[
                      "Hidden revenue leaks costing you thousands",
                      "Competitive advantages you're not leveraging",
                      "Customer acquisition channels with highest ROI",
                      "Operational bottlenecks slowing your growth",
                      "Key metrics you should be tracking"
                    ].map((item, i) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-gold font-bold mt-1">•</span>
                        <span className="text-foreground/80 text-sm">{item}</span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ scale: 0.95 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-8 p-4 bg-background rounded-lg border border-border"
                  >
                    <p className="text-foreground italic text-center">
                      "The diagnostic alone is worth more than the investment. 
                      We identified 3 revenue opportunities we never saw."
                    </p>
                    <p className="text-sm text-muted-foreground text-center mt-2">
                      — Sarah Chen, Founder of TechFlow
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-8 border border-white/30">
              <Sparkles className="w-4 h-4" />
              Limited Spots Available
              <Sparkles className="w-4 h-4" />
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready to Unlock Your{" "}
              <span className="relative">
                <span className="relative z-10">Potential?</span>
                <motion.div 
                  className="absolute -bottom-2 left-0 w-full h-3 bg-white/30 rounded-full"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </span>
            </h2>

            <p className="text-white/90 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of business owners who've gained clarity and accelerated their growth. 
              Apply now for your diagnostic session.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/apply">
                <Button size="lg" className="group bg-white text-primary hover:bg-white/90 px-10 h-14 text-base font-semibold shadow-2xl">
                  <span className="flex items-center gap-2">
                    Apply for Review 
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-10 h-14 text-base font-semibold">
                  Talk to Our Team
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex items-center justify-center gap-8 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" /> No obligation
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" /> 100% confidential
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4" /> Satisfaction guaranteed
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-8 bg-background border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-muted-foreground mb-6">Trusted by leading businesses</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50">
            {[1,2,3,4,5].map((i) => (
              <div key={i} className="h-8 w-24 bg-foreground/10 rounded animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;