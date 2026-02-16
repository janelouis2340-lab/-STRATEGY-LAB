import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import ApplicationForm from "@/components/ApplicationForm";
import { Button } from "@/components/ui/button";
import { Check, Clock, Shield, Sparkles, ArrowRight, Star, Zap, Target, TrendingUp, Award, Users, MessageCircle, Calendar, Mail, Phone, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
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
      ease: [0.215, 0.610, 0.355, 1.000]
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

const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.215, 0.610, 0.355, 1.000] }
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
  { 
    step: "1", 
    text: "Submit your application", 
    icon: Mail,
    gradient: "from-amber-500 to-orange-500",
    duration: "5-10 min"
  },
  { 
    step: "2", 
    text: "Our team reviews within 48 hours", 
    icon: Clock,
    gradient: "from-blue-500 to-cyan-500",
    duration: "< 48 hrs"
  },
  { 
    step: "3", 
    text: "If accepted, we schedule your session", 
    icon: Calendar,
    gradient: "from-purple-500 to-pink-500",
    duration: "24 hrs"
  },
  { 
    step: "4", 
    text: "30-45 min diagnostic call", 
    icon: MessageCircle,
    gradient: "from-emerald-500 to-teal-500",
    duration: "30-45 min"
  },
];

const benefits = [
  { icon: Shield, text: "No obligation, 100% confidential" },
  { icon: Award, text: "Senior advisors, not junior staff" },
  { icon: Users, text: "Limited to 10 sessions per month" },
  { icon: Star, text: "4.9/5 satisfaction rating" },
];

const sessionHighlights = [
  { icon: Target, text: "Identify growth blockers", color: "text-blue-500" },
  { icon: Zap, text: "Spot acquisition gaps", color: "text-amber-500" },
  { icon: TrendingUp, text: "Uncover revenue leaks", color: "text-emerald-500" },
  { icon: Star, text: "Get actionable next steps", color: "text-purple-500" },
];

const Apply = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <Layout>
      {/* Enhanced Hero Section */}
      <section ref={containerRef} className="relative min-h-[60vh] flex items-center overflow-hidden">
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

        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 w-full">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="text-center"
          >
            <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
                <Sparkles className="w-4 h-4" />
                Start Your Journey
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6"
            >
              Apply for a{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Diagnostic Session
                </span>
                <motion.div 
                  className="absolute -bottom-2 left-0 w-full h-3 bg-gold/20 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>
            </motion.h1>

            <motion.p
              initial="hidden" animate="visible" variants={fadeUp} custom={2}
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Tell us about your business and we'll determine if we're a good fit. 
              <span className="block mt-2 text-foreground/80">Only serious founders need apply.</span>
            </motion.p>

            {/* Trust Badges */}
            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <benefit.icon className="w-4 h-4 text-primary" />
                  <span>{benefit.text}</span>
                </div>
              ))}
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

      {/* Main Content Section */}
      <section className="py-20 md:py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Enhanced Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Process Timeline */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="premium-card p-6 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">What Happens Next</h3>
                  </div>

                  <div className="space-y-5">
                    {steps.map((item, index) => (
                      <motion.div
                        key={item.step}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 group/item"
                      >
                        <div className={`relative flex-shrink-0`}>
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${item.gradient} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                            {item.step}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-background rounded-full border-2 border-primary/20" />
                        </div>
                        <div className="flex-1 pt-1">
                          <p className="text-sm text-foreground font-medium">{item.text}</p>
                          <span className="text-xs text-muted-foreground">{item.duration}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Timeline connector (hidden on mobile) */}
                  <div className="absolute left-8 top-24 bottom-8 w-0.5 bg-gradient-to-b from-primary/20 via-primary/10 to-transparent hidden lg:block" />
                </div>
              </motion.div>

              {/* Session Highlights Card */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                className="premium-card p-6 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Star className="w-5 h-5 text-gold" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground">In Your Session</h4>
                  </div>

                  <ul className="space-y-4">
                    {sessionHighlights.map((item, index) => (
                      <motion.li
                        key={item.text}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 group/item"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-${item.color.split('-')[1]}/10 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform`}>
                          <item.icon className={`w-4 h-4 ${item.color}`} />
                        </div>
                        <span className="text-sm text-foreground/80 group-hover/item:text-foreground transition-colors">
                          {item.text}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 pt-4 border-t border-border"
                  >
                    <p className="text-xs text-muted-foreground italic">
                      "The diagnostic session alone transformed how we approach our marketing."
                    </p>
                    <p className="text-xs font-medium text-foreground mt-2">
                      — Michael R., SaaS Founder
                    </p>
                  </motion.div>
                </div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="premium-card p-4 text-center">
                  <div className="text-2xl font-bold text-gold mb-1">98%</div>
                  <p className="text-xs text-muted-foreground">Client satisfaction</p>
                </div>
                <div className="premium-card p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">500+</div>
                  <p className="text-xs text-muted-foreground">Businesses helped</p>
                </div>
              </motion.div>
            </div>

            {/* Enhanced Form Section */}
            <div className="lg:col-span-3">
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="premium-card p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">Your Information</h3>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form below to start your application
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Application Form */}
                  <ApplicationForm />

                  {/* Form Footer */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-6 pt-6 border-t border-border"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Shield className="w-4 h-4" />
                        <span>Your information is secure and confidential</span>
                      </div>
                      <Link to="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Alternative Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <p className="text-sm text-muted-foreground">
                  Prefer to talk first?{" "}
                  <Link to="/contact" className="text-primary font-medium hover:underline">
                    Contact our team
                  </Link>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview Section */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="label-tag mb-4 inline-block">Questions?</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get answers to common questions about the application process
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-left mb-8">
              {[
                "How long does the review take?",
                "What happens after I apply?",
                "Is my information confidential?",
                "What if I'm not accepted?"
              ].map((question, i) => (
                <motion.div
                  key={question}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="premium-card p-4 hover:border-primary/20 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {question}
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/faq">
              <Button variant="outline" className="gap-2">
                View all FAQs <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
        
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to get started?
            </h3>
            <p className="text-white/90 text-lg mb-8">
              Join hundreds of founders who've gained clarity through our diagnostic sessions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/apply">
                <Button size="lg" className="group bg-white text-primary hover:bg-white/90 px-8 h-13 text-base font-semibold shadow-2xl">
                  Apply Now <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-13 text-base font-semibold">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;