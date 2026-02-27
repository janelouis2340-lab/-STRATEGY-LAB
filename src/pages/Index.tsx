import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckItem, CrossItem, CheckMutedItem } from "@/components/ListItems";
import { ArrowRight, Check, Star, Zap, Target, TrendingUp, Sparkles, Shield, Award, Users, BarChart3, Globe2, Rocket, ChevronRight, HelpCircle, Lightbulb, Brain, AlertCircle } from "lucide-react";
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
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="text-3xl md:text-4xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-8 max-w-6xl mx-auto"
            >
              Do you think your business is losing a lot of money{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  and should be doing a lot better
                </span>
                <motion.div 
                  className="absolute -bottom-2 left-0 w-full h-3 bg-gold/20 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                />
              </span>{" "}
              but don't know how?
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
              className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              We help revenue-generating businesses in Lagos identify growth leaks, 
              fix structural gaps, and build trackable execution systems that make them more money.
            </motion.p>

            {/* Updated CTA Buttons */}
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeUp} 
              custom={3} 
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              {/* Apply as Business */}
              <Link to="/apply">
                <Button size="lg" className="group relative px-8 h-14 text-base font-semibold overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 group-hover:scale-105 transition-transform duration-300" />
                  <span className="relative flex items-center gap-2 text-white">
                    Apply as a Business
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>

              {/* Apply as Founder */}
              <Link to="/applyasafounder">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 h-14 text-base font-semibold border-primary text-primary hover:bg-primary/5"
                >
                  Apply as a Founder
                </Button>
              </Link>
            </motion.div>

            <span className="block mt-4 text-foreground/80 text-sm">
              Not every application is accepted
            </span>

            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={fadeUp} 
              custom={4} 
              className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground"
            >
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success" /> Selective acceptance
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-success" /> 100% confidential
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

      {/* ================= WHO WE ARE ================= */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        {/* Decorative elements */}
        <div className="absolute top-40 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block px-4 py-2 bg-primary/5 rounded-full">
              ✦ WHO WE ARE ✦
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              A Strategy & Systems Studio for{' '}
              <span className="relative">
                <span className="relative z-10">Revenue Growth</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/10 -z-10 rounded-full" />
              </span>
            </h2>

            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We are a business advisory and strategy studio focused on helping SMEs 
              unlock revenue growth through clearer strategy, stronger systems, and 
              better execution.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="premium-card p-8 hover:shadow-xl transition-shadow">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Many SMEs struggle not because their ideas are bad, but because their 
                  operations, pricing, customer acquisition, or internal processes are 
                  not designed to support sustainable revenue growth.
                </p>
              </div>

              <div className="premium-card p-8 hover:shadow-xl transition-shadow">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Our role is to identify those gaps and design practical, measurable solutions.
                </p>
              </div>

              <div className="premium-card p-8 hover:shadow-xl transition-shadow bg-gradient-to-br from-primary/5 to-transparent">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  At <span className="text-foreground font-semibold text-xl">Growth Clarity Labs</span>, 
                  we combine business strategy, operational thinking, and practical 
                  execution to help businesses move from uncertainty to clarity.
                </p>
              </div>
            </motion.div>

            {/* Right Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="premium-card p-8 hover:shadow-xl transition-shadow">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Our work begins with diagnosing how a business currently operates — 
                  from revenue generation and customer acquisition to workflows and operational structure.
                </p>
              </div>

              <div className="premium-card p-8 hover:shadow-xl transition-shadow">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  From there, we design practical solutions that may involve improving internal processes, 
                  restructuring pricing models, redesigning product offerings, or combining software and 
                  operational systems to improve efficiency and scalability.
                </p>
              </div>

              <div className="premium-card p-8 hover:shadow-xl transition-shadow">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  We also work with professionals and founders who need help evaluating ideas, 
                  shaping concepts, building MVPs, and identifying clear pathways to revenue generation.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Closing Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 text-center max-w-4xl mx-auto"
          >
            <div className="premium-card p-10 relative overflow-hidden group">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                
                <p className="text-2xl text-foreground font-semibold leading-relaxed mb-4">
                  Our goal is simple: to help businesses move from ideas and effort 
                  to measurable growth.
                </p>
                
                <div className="w-20 h-1 bg-primary/20 rounded-full mx-auto my-6" />
                
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Sustainable business growth is not just an art — it is also a science 
                  built on clarity, structure, and disciplined execution.
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-primary/10">
                  <div>
                    <div className="text-3xl font-bold text-primary">200+</div>
                    <div className="text-sm text-muted-foreground">SMEs Transformed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">184%</div>
                    <div className="text-sm text-muted-foreground">Avg. Growth</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">40+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FOR FOUNDERS SECTION ================= */}
      <section className="py-28 bg-card relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_hsl(168_50%_20%_/_0.15),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_hsl(168_50%_20%_/_0.1),_transparent_60%)]" />
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,_hsl(168_50%_20%_/_0.1)_1px,_transparent_1px)] bg-[size:2rem_2rem]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-8"
            >
              <Lightbulb className="w-10 h-10 text-primary" />
            </motion.div>

            {/* Main headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight"
            >
              Have you got a business idea, capital but{' '}
              <span className="relative inline-block">
                <span className="relative z-10">no structure or know-how</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-primary/20 -z-10 rounded-full" />
              </span>{' '}
              on how to implement and bring it to life?
            </motion.h2>

            {/* Subheadline */}
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl font-semibold text-foreground mb-6"
            >
              We can help you{' '}
              <span className="text-primary">validate your business idea</span>
            </motion.h3>

            {/* Value proposition card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="max-w-3xl mx-auto my-10"
            >
              <div className="premium-card p-8 relative overflow-hidden group">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
                
                <div className="relative">
                  {/* Brain icon */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Brain className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  {/* Key message */}
                  <p className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-4">
                    You are not paying for time.
                  </p>
                  <p className="text-2xl md:text-3xl font-bold text-primary mb-6">
                    You are paying to avoid expensive mistakes.
                  </p>

                  {/* Supporting points */}
                  <div className="grid md:grid-cols-2 gap-4 mt-8">
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <AlertCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-left text-foreground">Average mistake costs founders ₦2.5M+</span>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-left text-foreground">94% of validated ideas succeed</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Link to="/applyasafounder">
                <Button 
                  size="lg" 
                  className="group relative px-10 h-16 text-lg font-semibold overflow-hidden shadow-xl hover:shadow-2xl transition-shadow"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 group-hover:scale-105 transition-transform duration-300" />
                  <span className="relative flex items-center gap-3 text-white">
                    Apply as a Founder
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </Link>
              
              <p className="text-sm text-muted-foreground mt-4">
                ✦ Limited spots available for founder validation ✦
              </p>
            </motion.div>
          </motion.div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Who Are We Targeting</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for Operational businesses in Lagos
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
                    <h3 className="text-2xl font-bold text-foreground">This Is For You If:</h3>
                  </div>
                  <ul className="space-y-5">
                    <CheckItem text="Your business is already generating revenue" />
                    <CheckItem text="Your website or digital presence isn't converting properly" />
                    <CheckItem text="You have run business ads before but couldn't track results clearly" />
                    <CheckItem text="Business growth is dropping" />
                    <CheckItem text="You are seeking to build a revenue generating, digital structure for your business." />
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
                    <h3 className="text-2xl font-bold text-foreground">This Is Not For:</h3>
                  </div>
                  <ul className="space-y-5">
                    <CrossItem text="Non-operational businesses" />
                    <CrossItem text="Non-committal idea exploration" />
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Is This For You - Centered */}
      <section className="py-28 bg-card relative overflow-hidden">
        {/* Enhanced background effects - colors preserved */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(168_50%_20%_/_0.05),_transparent_50%)]" />
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,_hsl(168_50%_20%_/_0.03)_1px,_transparent_1px),linear-gradient(to_bottom,_hsl(168_50%_20%_/_0.03)_1px,_transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="label-tag mb-4 inline-block"
            >
              SPEAKING DIRECTLY TO POTENTIAL CLIENTS
            </motion.span>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              The growth problem for the average Lagos SME is{' '}
              <span className="relative">
                <span className="relative z-10">Structural.</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/10 -z-10 rounded-full" />
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              You probably don't have a revenue problem. You likely have a structure problem{' '}
              <span className="text-foreground font-medium">and we will help you fix it.</span>
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="premium-card transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden group"
            >
              {/* Subtle shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              
              <div className="relative z-10">
                {/* Centered header */}
                <div className="flex flex-col items-center text-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    Common issues we encounter:
                  </h3>
                </div>

                {/* Centered list */}
                <ul className="space-y-5 max-w-md mx-auto">
                  <CheckItem text="Poor trackable sales funnel" />
                  <CheckItem text="No proper online ordering system" />
                  <CheckItem text="Poor customer follow-up system" />
                  <CheckItem text="Money spent on ads without tracking" />
                  <CheckItem text="Website that doesn't convert" />
                  <CheckItem text="No structured growth strategy" />
                </ul>

                {/* Centered progress indicator */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-8 pt-6 border-t border-primary/10 max-w-md mx-auto"
                >
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Structural gaps identified:</span>
                    <span className="text-foreground font-semibold">6 common patterns</span>
                  </div>
                  <div className="w-full h-1 bg-primary/5 rounded-full mt-2 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="h-full bg-primary/30 rounded-full"
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center relative"
          >
            {/* Decorative element */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-6 text-6xl text-primary/5 font-serif">"</div>
            
            <p className="text-muted-foreground relative max-w-2xl mx-auto">
              You probably don't have a revenue problem. You likely have a structure problem{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-foreground font-semibold">and we will help you fix it.</span>
                <span className="absolute bottom-1 left-0 w-full h-2 bg-primary/10 -z-10 rounded-full" />
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Process Timeline */}
      <section 
        id="how-it-works"
        className="py-28 bg-background relative overflow-hidden scroll-mt-24"
      >
        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-card to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="label-tag mb-4 inline-block">How it works</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              How it works
            </h2>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-24 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent hidden lg:block" />

            <div className="grid lg:grid-cols-4 gap-8">
              
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="premium-card text-center pt-12 pb-8">
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      1️⃣
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Apply for review
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Fill out a short form about your business.
                  </p>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="premium-card text-center pt-12 pb-8">
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      2️⃣
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Internal review
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We will assess if your business is a good fit for us.
                  </p>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="premium-card text-center pt-12 pb-8">
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      3️⃣
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Book your session
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If accepted, we send a scheduling link.
                  </p>

                  <span className="absolute top-4 right-4 text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                    30-45 min
                  </span>
                </div>
              </motion.div>

              {/* Step 4 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="premium-card text-center pt-12 pb-8">
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary/70 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      4️⃣
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Decide next steps after the call
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If needed, we can discuss and design a structured implementation plan.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Diagnostic Session */}
      <section className="py-28 bg-card relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_50%20%_/_0.2),_transparent_60%)]" />
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">What we are not</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                We Are Not a Marketing Agency
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                If you want clarity before spending more money, this is for you.
              </p>

              <div className="space-y-4">
                {[
                  "We don't run ads for you.",
                  "We don't 'manage social media.'"
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-background/50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-destructive" />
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
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Star className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      What we do
                    </h3>
                  </div>

                  <p className="text-foreground/80 leading-relaxed">
                    We diagnose structural inefficiencies and design systems that improve revenue predictability.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </Layout>
  );
};

export default Index;