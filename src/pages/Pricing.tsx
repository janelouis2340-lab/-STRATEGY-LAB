import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Check, ArrowRight, Sparkles, Star, Zap, Shield, 
  Clock, Users, Award, TrendingUp, Target, Gift,
  HelpCircle, ChevronRight, CreditCard, Calendar,
  MessageCircle, FileText, BarChart3, Rocket
} from "lucide-react";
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

const plans = [
  {
    name: "Diagnostic Session",
    price: "$497",
    period: "one-time",
    description: "A focused 30–45 minute session to identify your core growth blockers.",
    features: [
      "30–45 min diagnostic call",
      "Growth blocker identification",
      "Customer acquisition analysis",
      "Written summary & key takeaways",
      "Actionable next steps",
      "Follow-up email support"
    ],
    icon: Target,
    gradient: "from-blue-500 to-cyan-500",
    popular: false,
    savings: null,
    cta: "Start Diagnostic"
  },
  {
    name: "Growth Strategy",
    price: "$1,497",
    period: "one-time",
    description: "Deep-dive strategy session with comprehensive roadmap and follow-up.",
    features: [
      "Everything in Diagnostic Session",
      "90-minute deep-dive session",
      "Competitive landscape analysis",
      "Custom growth roadmap",
      "Revenue optimization plan",
      "30-day follow-up check-in",
      "Strategy document & slides"
    ],
    icon: Rocket,
    gradient: "from-purple-500 to-pink-500",
    popular: true,
    savings: "Save $200",
    cta: "Get Strategy Session"
  },
  {
    name: "Ongoing Advisory",
    price: "$2,997",
    period: "/month",
    description: "Continuous strategic guidance with priority access to our team.",
    features: [
      "Everything in Growth Strategy",
      "Bi-weekly strategy calls",
      "Slack/email access to advisors",
      "Performance tracking dashboard",
      "Quarterly business reviews",
      "Priority scheduling",
      "Custom KPI development"
    ],
    icon: Award,
    gradient: "from-emerald-500 to-teal-500",
    popular: false,
    savings: null,
    cta: "Start Advisory"
  },
];

const faqs = [
  {
    question: "Is there a money-back guarantee?",
    answer: "Yes, if you're not satisfied with your session, we'll refund 100% of your investment."
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Absolutely. You can upgrade to any plan at any time, and we'll credit your remaining balance."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for annual commitments."
  },
  {
    question: "How are sessions delivered?",
    answer: "All sessions are conducted via video call (Zoom/Google Meet) and recorded for your reference."
  }
];

const guarantees = [
  { icon: Shield, text: "30-day money-back guarantee" },
  { icon: Clock, text: "Cancel anytime" },
  { icon: CreditCard, text: "Secure payments" },
  { icon: Award, text: "Certified advisors" },
];

const compareFeatures = [
  { name: "Session duration", basic: "30-45 min", pro: "90 min", enterprise: "Unlimited" },
  { name: "Follow-up support", basic: "Email", pro: "30 days", enterprise: "Ongoing" },
  { name: "Strategy document", basic: "Summary", pro: "Detailed", enterprise: "Comprehensive" },
  { name: "Priority access", basic: false, pro: true, enterprise: true },
  { name: "Performance tracking", basic: false, pro: false, enterprise: true },
];

const Pricing = () => {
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
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.2),_transparent_60%)]"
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
                Simple, Transparent Pricing
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6"
            >
              Invest in{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Clarity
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
              Choose the engagement level that fits your business needs. 
              <span className="block mt-2 text-foreground/80">All plans include our satisfaction guarantee.</span>
            </motion.p>

            {/* Guarantees */}
            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="mt-8 flex flex-wrap items-center justify-center gap-6"
            >
              {guarantees.map((guarantee, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <guarantee.icon className="w-4 h-4 text-primary" />
                  <span>{guarantee.text}</span>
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

      {/* Pricing Cards Section */}
      <section className="py-20 md:py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-gold to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                      <Star className="w-3 h-3" />
                      Most Popular
                      <Star className="w-3 h-3" />
                    </span>
                  </div>
                )}

                {/* Savings Badge */}
                {plan.savings && (
                  <div className="absolute -right-2 top-8 z-10">
                    <span className="bg-success text-white text-xs font-bold px-3 py-1 rounded-l-full shadow-lg">
                      {plan.savings}
                    </span>
                  </div>
                )}

                <div className={`premium-card p-8 flex flex-col h-full relative overflow-hidden ${
                  plan.popular ? "border-primary shadow-xl shadow-primary/10 ring-2 ring-primary/20" : ""
                }`}>
                  {/* Background Gradient */}
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-r ${plan.gradient} opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity`} />

                  <div className="relative">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${plan.gradient} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <plan.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Title and Price */}
                    <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      <span className="text-sm text-muted-foreground">{plan.period}</span>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 flex-1 mb-8">
                      {plan.features.map((feature) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 }}
                          className="flex items-start gap-3 group/item"
                        >
                          <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover/item:bg-success/20 transition-colors">
                            <Check className="w-3 h-3 text-success" strokeWidth={3} />
                          </div>
                          <span className="text-sm text-foreground/80 group-hover/item:text-foreground transition-colors">
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link to="/apply" className="mt-auto block">
                      <Button
                        className={`w-full font-semibold gap-2 group/btn ${
                          plan.popular 
                            ? "shadow-lg shadow-primary/30 bg-gradient-to-r from-primary to-primary/90" 
                            : ""
                        }`}
                        variant={plan.popular ? "default" : "outline"}
                        size="lg"
                      >
                        {plan.cta}
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>

                    {/* Plan Footer */}
                    <p className="text-xs text-center text-muted-foreground mt-4">
                      No contracts • Cancel anytime
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Money-back Guarantee Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm">
              <Shield className="w-4 h-4" />
              <span>All plans include a 30-day money-back guarantee. No questions asked.</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-28 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">Compare Plans</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Find the Right Fit
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Detailed comparison of what each plan includes
            </p>
          </motion.div>

          <div className="premium-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="p-6 text-left text-foreground font-bold">Features</th>
                    <th className="p-6 text-center text-foreground font-bold">Diagnostic</th>
                    <th className="p-6 text-center text-foreground font-bold bg-primary/5">Growth</th>
                    <th className="p-6 text-center text-foreground font-bold">Advisory</th>
                  </tr>
                </thead>
                <tbody>
                  {compareFeatures.map((feature, index) => (
                    <motion.tr
                      key={feature.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-border last:border-0"
                    >
                      <td className="p-6 text-foreground">{feature.name}</td>
                      <td className="p-6 text-center">
                        {typeof feature.basic === 'boolean' ? (
                          feature.basic ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )
                        ) : (
                          <span className="text-sm text-foreground">{feature.basic}</span>
                        )}
                      </td>
                      <td className="p-6 text-center bg-primary/5">
                        {typeof feature.pro === 'boolean' ? (
                          feature.pro ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )
                        ) : (
                          <span className="text-sm text-foreground font-medium">{feature.pro}</span>
                        )}
                      </td>
                      <td className="p-6 text-center">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 text-success mx-auto" />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )
                        ) : (
                          <span className="text-sm text-foreground">{feature.enterprise}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our pricing and plans
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="premium-card p-6 hover:border-primary/30 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <HelpCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link to="/contact">
              <Button variant="outline" className="gap-2">
                Contact Us <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-28 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">Value</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                More Than Just a{" "}
                <span className="bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Session
                </span>
              </h2>
              
              <div className="space-y-4">
                {[
                  "Experienced advisors, not junior consultants",
                  "Actionable insights you can implement immediately",
                  "Long-term partnership beyond single sessions",
                  "Proven frameworks used by 500+ businesses"
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-success" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-6">
                <Link to="/apply">
                  <Button className="group gap-2">
                    Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/about" className="text-primary hover:underline text-sm">
                  Learn more about us
                </Link>
              </div>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "500+", label: "Businesses Helped", icon: Users },
                { value: "98%", label: "Satisfaction Rate", icon: Star },
                { value: "15+", label: "Years Experience", icon: Clock },
                { value: "40+", label: "Industries", icon: TrendingUp },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -3 }}
                  className="premium-card p-6 text-center"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gold mb-1">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
        
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of founders who've gained clarity and accelerated their growth.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/apply">
                <Button size="lg" className="group bg-white text-primary hover:bg-white/90 px-8 h-14 text-base font-semibold shadow-2xl">
                  Apply for Diagnostic <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-14 text-base font-semibold">
                  Schedule Consultation
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Secure payment
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> Instant booking
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" /> 30-day guarantee
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;