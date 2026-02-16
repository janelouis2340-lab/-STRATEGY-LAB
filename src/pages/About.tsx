import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Target, Users, Lightbulb, Award, Sparkles, ArrowRight, 
  Check, Star, Zap, TrendingUp, Shield, Globe2, Briefcase,
  Calendar, MessageCircle, Heart, Compass, Rocket, ChevronRight,
  Quote, Coffee, Clock, BookOpen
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

const values = [
  { 
    icon: Target, 
    title: "Precision", 
    desc: "We don't do fluff. Every session is laser-focused on identifying real issues and real solutions.",
    gradient: "from-blue-500 to-cyan-500",
    stats: "100% focused"
  },
  { 
    icon: Users, 
    title: "Selectivity", 
    desc: "We only work with businesses we believe we can genuinely help. That's why we have an application process.",
    gradient: "from-purple-500 to-pink-500",
    stats: "<10% acceptance"
  },
  { 
    icon: Lightbulb, 
    title: "Clarity", 
    desc: "Our goal is to give you absolute clarity on your business situation — what's working, what's not, and why.",
    gradient: "from-amber-500 to-orange-500",
    stats: "100% transparent"
  },
  { 
    icon: Award, 
    title: "Integrity", 
    desc: "Honest feedback, even when it's not what you want to hear. Growth starts with truth.",
    gradient: "from-emerald-500 to-teal-500",
    stats: "Radical honesty"
  },
];

const teamMembers = [
  {
    name: "Michael Chen",
    role: "Founder & Lead Strategist",
    bio: "15+ years helping startups scale from $1M to $50M+",
    expertise: ["Growth Strategy", "Market Positioning", "Operations"],
    image: "MC"
  },
  {
    name: "Sarah Williams",
    role: "Growth Advisor",
    bio: "Former CMO of two SaaS unicorns, expert in customer acquisition",
    expertise: ["Marketing", "Customer Acquisition", "Brand Strategy"],
    image: "SW"
  },
  {
    name: "David Rodriguez",
    role: "Business Analyst",
    bio: "Specializes in identifying revenue leaks and optimization opportunities",
    expertise: ["Data Analysis", "Process Optimization", "Metrics"],
    image: "DR"
  }
];

const milestones = [
  { year: "2018", event: "Strategy Lab founded", icon: Rocket },
  { year: "2019", event: "First 100 businesses helped", icon: Users },
  { year: "2020", event: "Launched diagnostic session model", icon: Target },
  { year: "2021", event: "Expanded team to 5 advisors", icon: Users },
  { year: "2022", event: "500+ businesses served", icon: Award },
  { year: "2023", event: "Opened global remote operations", icon: Globe2 },
];

const stats = [
  { value: "500+", label: "Businesses Helped", icon: Briefcase },
  { value: "98%", label: "Client Satisfaction", icon: Star },
  { value: "15+", label: "Years Combined Experience", icon: Clock },
  { value: "40+", label: "Industries Served", icon: Globe2 },
];

const About = () => {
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
      <section ref={containerRef} className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse delay-500" />
          </div>
          <motion.div 
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(168_50%_20%_/_0.3),_transparent_60%)]"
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
                About Strategy Lab
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6"
            >
              Built on{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Real Experience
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
              Strategy Lab was founded to bridge the gap between where businesses are 
              and where they could be. No fluff. No generic advice. Just clarity.
            </motion.p>

            {/* Quick Stats */}
            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="mt-12 flex flex-wrap items-center justify-center gap-8"
            >
              {stats.slice(0, 2).map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-gold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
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

      {/* Stats Bar */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Story Section */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                Why Strategy Lab{" "}
                <span className="bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Exists
                </span>
              </h2>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  Too many businesses stall — not because they lack effort, but because they lack clarity. 
                  Founders and teams spend months executing strategies that don't align with their real growth levers.
                </p>
                
                <div className="relative pl-6 border-l-4 border-gold/30 py-2">
                  <p className="text-foreground italic">
                    "We've seen too many great ideas fail due to poor execution and lack of strategic direction."
                  </p>
                </div>
                
                <p>
                  Strategy Lab was created to solve that. We run focused diagnostic sessions that cut through the 
                  noise and identify the specific blockers preventing growth. No fluff, no generic advice — just 
                  honest, actionable insights.
                </p>
                
                <p>
                  We're selective about who we work with because the best results come from working with businesses 
                  that are ready to act. If we're not the right fit, we'll tell you upfront.
                </p>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <Link to="/apply">
                  <Button className="group gap-2">
                    Work With Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Heart className="w-4 h-4 text-gold" />
                  <span>Passionate about your success</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="premium-card p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
                
                <div className="relative">
                  <Quote className="w-10 h-10 text-gold/30 mb-4" />
                  <p className="text-xl text-foreground font-medium mb-6">
                    "The diagnostic session gave us more clarity in 45 minutes than we had in the previous 6 months."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Jennifer Park</p>
                      <p className="text-sm text-muted-foreground">CEO, TechFlow Solutions</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gold/10 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Values Section */}
      <section className="py-28 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">What Drives Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every interaction and decision we make
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="premium-card p-8 relative overflow-hidden h-full">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-r ${value.gradient} opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity`} />
                  
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${value.gradient} bg-opacity-10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <value.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{value.title}</h3>
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary">
                        {value.stats}
                      </span>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {value.desc}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-primary">
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">Our Team</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Meet the Experts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Seasoned professionals with decades of combined experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="premium-card p-6 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                  
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                      {member.image}
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-primary mb-3">{member.role}</p>
                    <p className="text-sm text-muted-foreground mb-4">{member.bio}</p>
                    
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.expertise.map((exp) => (
                        <span key={exp} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                          {exp}
                        </span>
                      ))}
                    </div>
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
            <Button variant="outline" className="gap-2">
              View Full Team <ChevronRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-28 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="label-tag mb-4 inline-block">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Key Milestones
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The path that brought us to where we are today
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="premium-card p-4 hover:border-primary/30 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <milestone.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-lg font-bold text-gold mb-1">{milestone.year}</div>
                  <p className="text-xs text-muted-foreground">{milestone.event}</p>
                </div>
                
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute w-full h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent top-1/2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">Our Philosophy</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Clarity First.{" "}
                <span className="bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Always.
                </span>
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                    <Compass className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Strategic Direction</h3>
                    <p className="text-sm text-muted-foreground">We help you find the right path, not just any path.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                    <Zap className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Actionable Insights</h3>
                    <p className="text-sm text-muted-foreground">Every session delivers concrete next steps you can execute.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:scale-110 transition-transform">
                    <Heart className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">Long-term Partnership</h3>
                    <p className="text-sm text-muted-foreground">We're invested in your success beyond a single session.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="premium-card p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-6 h-6 text-gold" />
                <h3 className="text-xl font-bold text-foreground">Our Approach</h3>
              </div>
              
              <ul className="space-y-4">
                {[
                  "Deep dive analysis of your specific situation",
                  "Identify hidden opportunities and threats",
                  "Create actionable roadmap for growth",
                  "Provide honest, unbiased feedback",
                  "Support you through implementation"
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </motion.li>
                ))}
              </ul>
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
              Ready to Gain Clarity?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join hundreds of business owners who've transformed their approach through our diagnostic sessions.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/apply">
                <Button size="lg" className="group bg-white text-primary hover:bg-white/90 px-8 h-14 text-base font-semibold shadow-2xl">
                  Apply for Diagnostic <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-14 text-base font-semibold">
                  Contact Us
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center gap-6 text-white/80 text-sm">
              <span className="flex items-center gap-2">
                <Coffee className="w-4 h-4" /> No pressure, just clarity
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" /> 100% confidential
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;