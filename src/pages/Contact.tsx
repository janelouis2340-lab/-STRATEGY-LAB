import { motion, useScroll, useTransform } from "framer-motion";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { 
  Mail, MapPin, Clock, Sparkles, Send, Phone, MessageCircle, 
  Check, ArrowRight, Shield, Users, Globe2, Instagram, Linkedin, 
  Twitter, Facebook, HelpCircle, ChevronRight 
} from "lucide-react";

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

const contactMethods = [
  { 
    icon: Mail, 
    title: "Email", 
    value: "hello@strategylab.com",
    description: "For general inquiries",
    gradient: "from-blue-500 to-cyan-500",
    action: "Send email"
  },
  { 
    icon: MessageCircle, 
    title: "Live Chat", 
    value: "Available 9am-5pm EST",
    description: "Instant support",
    gradient: "from-purple-500 to-pink-500",
    action: "Start chat"
  },
  { 
    icon: Phone, 
    title: "Phone", 
    value: "+1 (555) 123-4567",
    description: "By appointment only",
    gradient: "from-emerald-500 to-teal-500",
    action: "Schedule call"
  },
];

const faqs = [
  {
    question: "How quickly do you respond?",
    answer: "We aim to respond to all inquiries within 24 hours during business days."
  },
  {
    question: "Do you offer free consultations?",
    answer: "We offer a paid diagnostic session that includes a comprehensive review of your business."
  },
  {
    question: "What information should I include?",
    answer: "Include your business type, current challenges, and what you're hoping to achieve."
  }
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "text-[#0077B5]" },
  { icon: Twitter, href: "#", label: "Twitter", color: "text-[#1DA1F2]" },
  { icon: Instagram, href: "#", label: "Instagram", color: "text-[#E4405F]" },
  { icon: Facebook, href: "#", label: "Facebook", color: "text-[#1877F2]" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({ 
        title: "Missing information", 
        description: "Please fill in all required fields",
        variant: "destructive" 
      });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: "Message sent successfully!", 
        description: "We'll get back to you within 24 hours.",
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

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
                Get in Touch
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <motion.h1
              initial="hidden" animate="visible" variants={fadeUp} custom={1}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-6"
            >
              Let's{" "}
              <span className="relative">
                <span className="relative z-10 bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Connect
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
              Have a question or want to learn more about how we can help your business grow? 
              <span className="block mt-2 text-foreground/80">We'd love to hear from you.</span>
            </motion.p>

            {/* Quick Stats */}
            <motion.div 
              initial="hidden" animate="visible" variants={fadeUp} custom={3}
              className="mt-8 flex flex-wrap items-center justify-center gap-6"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-primary" />
                <span>24h response time</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4 text-primary" />
                <span>500+ clients helped</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe2 className="w-4 h-4 text-primary" />
                <span>Worldwide support</span>
              </div>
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

      {/* Contact Methods Grid */}
      <section className="py-12 bg-background border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="premium-card p-6 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${method.gradient} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <method.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-1">{method.title}</h3>
                <p className="text-sm font-medium text-primary mb-2">{method.value}</p>
                <p className="text-xs text-muted-foreground mb-4">{method.description}</p>
                <Button variant="link" className="p-0 h-auto text-sm text-primary gap-1 group-hover:gap-2 transition-all">
                  {method.action} <ArrowRight className="w-3 h-3" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 md:py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Enhanced Contact Info Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Contact Information Card */}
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
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">Contact Information</h3>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4 group/item">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary/20 transition-colors">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">Email</p>
                        <p className="text-sm text-muted-foreground mb-1">hello@strategylab.com</p>
                        <p className="text-xs text-primary">Usually responds within 2 hours</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group/item">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary/20 transition-colors">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">Location</p>
                        <p className="text-sm text-muted-foreground mb-1">Remote — Worldwide</p>
                        <p className="text-xs text-primary">Serving clients globally</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 group/item">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary/20 transition-colors">
                        <Clock className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground mb-1">Response Time</p>
                        <p className="text-sm text-muted-foreground mb-1">Within 24 hours</p>
                        <p className="text-xs text-primary">Mon-Fri, 9am-6pm EST</p>
                      </div>
                    </div>
                  </div>

                  {/* Office Hours Badge */}
                  <div className="mt-6 p-3 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-xs text-muted-foreground text-center">
                      <span className="font-semibold text-foreground">Office hours:</span> Monday-Friday, 9:00 AM - 6:00 PM EST
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Social Links Card */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={1}
                className="premium-card p-6 relative overflow-hidden"
              >
                <h4 className="text-lg font-bold text-foreground mb-4">Connect With Us</h4>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ y: -3 }}
                      className="w-12 h-12 rounded-xl bg-card hover:bg-primary/10 flex items-center justify-center border border-border hover:border-primary/30 transition-all group"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <social.icon className={`w-5 h-5 ${social.color} group-hover:scale-110 transition-transform`} />
                    </motion.a>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Follow us for updates, tips, and success stories
                </p>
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
                  <div className="text-2xl font-bold text-gold mb-1">24h</div>
                  <p className="text-xs text-muted-foreground">Avg. response time</p>
                </div>
                <div className="premium-card p-4 text-center">
                  <div className="text-2xl font-bold text-primary mb-1">98%</div>
                  <p className="text-xs text-muted-foreground">Satisfaction rate</p>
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
                      <h3 className="text-2xl font-bold text-foreground mb-2">Send us a Message</h3>
                      <p className="text-sm text-muted-foreground">
                        Fill out the form below and we'll get back to you within 24 hours
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Your Name <span className="text-destructive">*</span>
                        </label>
                        <Input 
                          placeholder="John Doe" 
                          value={form.name} 
                          onChange={(e) => setForm({ ...form, name: e.target.value })} 
                          className="h-12 bg-background border-border focus:border-primary transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Email Address <span className="text-destructive">*</span>
                        </label>
                        <Input 
                          placeholder="john@example.com" 
                          type="email" 
                          value={form.email} 
                          onChange={(e) => setForm({ ...form, email: e.target.value })} 
                          className="h-12 bg-background border-border focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Subject</label>
                      <Input 
                        placeholder="What's this about?" 
                        value={form.subject} 
                        onChange={(e) => setForm({ ...form, subject: e.target.value })} 
                        className="h-12 bg-background border-border focus:border-primary transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Your Message <span className="text-destructive">*</span>
                      </label>
                      <Textarea 
                        placeholder="Tell us about your business and how we can help..." 
                        value={form.message} 
                        onChange={(e) => setForm({ ...form, message: e.target.value })} 
                        className="min-h-[160px] bg-background border-border focus:border-primary transition-colors resize-none"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full h-12 font-semibold relative overflow-hidden group"
                      disabled={loading}
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 group-hover:scale-105 transition-transform duration-300" />
                      <span className="relative flex items-center justify-center gap-2">
                        {loading ? (
                          <>
                            <span className="animate-spin">⚪</span>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message 
                            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </span>
                    </Button>

                    {/* Form Footer */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Shield className="w-3 h-3" />
                        <span>Your information is secure</span>
                      </div>
                      <Link to="/privacy" className="text-primary hover:underline">
                        Privacy Policy
                      </Link>
                    </div>
                  </form>
                </div>
              </motion.div>

              {/* Alternative Contact Options */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-6 flex items-center justify-between"
              >
                <p className="text-sm text-muted-foreground">
                  Need immediate assistance?{" "}
                  <Link to="/faq" className="text-primary font-medium hover:underline">
                    Check our FAQ
                  </Link>
                </p>
                <Link to="/apply">
                  <Button variant="outline" size="sm" className="gap-2">
                    Apply for Session <ChevronRight className="w-3 h-3" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.1),_transparent_70%)]" />
        
        <div className="relative max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="label-tag mb-4 inline-block">Quick Answers</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Find answers to common questions about contacting us
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="premium-card overflow-hidden"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">{faq.question}</span>
                  </div>
                  <ChevronRight 
                    className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${
                      activeFaq === index ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ 
                    height: activeFaq === index ? 'auto' : 0,
                    opacity: activeFaq === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 border-t border-border">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link to="/faq">
              <Button variant="link" className="gap-2">
                View all FAQs <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Map/Office Location Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        
        <div className="relative max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="label-tag mb-4 inline-block">Global Presence</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                We Serve Clients{" "}
                <span className="bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">
                  Worldwide
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                While we're a remote-first company, our team is strategically located across 
                time zones to provide the best support possible.
              </p>
              
              <div className="space-y-4">
                {['North America', 'Europe', 'Asia-Pacific'].map((region, i) => (
                  <motion.div
                    key={region}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 text-success" />
                    <span className="text-foreground">{region}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="premium-card p-8 text-center"
            >
              <Globe2 className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Remote-First Culture</h3>
              <p className="text-muted-foreground mb-4">
                We meet you where you are, with flexible scheduling across time zones
              </p>
              <div className="text-sm text-primary">
                <span className="font-semibold">Current time:</span>{" "}
                {new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour12: false })}
              </div>
            </motion.div>
          </div>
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
              Ready to transform your business?
            </h3>
            <p className="text-white/90 text-lg mb-8">
              Take the first step toward clarity and growth today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/apply">
                <Button size="lg" className="group bg-white text-primary hover:bg-white/90 px-8 h-13 text-base font-semibold shadow-2xl">
                  Apply for Diagnostic <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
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

export default Contact;