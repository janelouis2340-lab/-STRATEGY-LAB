import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Target, Users, Lightbulb, Award } from "lucide-react";

const values = [
  { icon: Target, title: "Precision", desc: "We don't do fluff. Every session is laser-focused on identifying real issues and real solutions." },
  { icon: Users, title: "Selectivity", desc: "We only work with businesses we believe we can genuinely help. That's why we have an application process." },
  { icon: Lightbulb, title: "Clarity", desc: "Our goal is to give you absolute clarity on your business situation — what's working, what's not, and why." },
  { icon: Award, title: "Integrity", desc: "Honest feedback, even when it's not what you want to hear. Growth starts with truth." },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(168_50%_20%_/_0.3),_transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
          <span className="label-tag mb-4 inline-block">About Us</span>
          <h1 className="text-4xl md:text-5xl font-bold text-hero-foreground mb-5">
            Built on <span className="italic gold-accent">Real Experience</span>
          </h1>
          <p className="text-lg text-hero-muted max-w-xl mx-auto leading-relaxed">
            Strategy Lab was founded to bridge the gap between where businesses are and where they could be.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <span className="label-tag mb-3 inline-block">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Why Strategy Lab Exists</h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Too many businesses stall — not because they lack effort, but because they lack clarity. Founders and teams spend months executing strategies that don't align with their real growth levers.
            </p>
            <p>
              Strategy Lab was created to solve that. We run focused diagnostic sessions that cut through the noise and identify the specific blockers preventing growth. No fluff, no generic advice — just honest, actionable insights.
            </p>
            <p>
              We're selective about who we work with because the best results come from working with businesses that are ready to act. If we're not the right fit, we'll tell you upfront.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-card">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="label-tag mb-3 inline-block">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="premium-card flex gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <v.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
