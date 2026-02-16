import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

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
    ],
    popular: false,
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
    ],
    popular: true,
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
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <Layout>
      <section className="hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(168_50%_20%_/_0.2),_transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28 text-center">
          <span className="label-tag mb-4 inline-block">Pricing</span>
          <h1 className="text-4xl md:text-5xl font-bold text-hero-foreground mb-5">
            Invest in <span className="italic gold-accent">Clarity</span>
          </h1>
          <p className="text-lg text-hero-muted max-w-xl mx-auto leading-relaxed">
            Choose the engagement level that fits your business needs.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative premium-card flex flex-col ${plan.popular ? "border-primary shadow-lg shadow-primary/10 ring-1 ring-primary/20" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{plan.description}</p>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-success flex-shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/apply">
                  <Button
                    className={`w-full font-semibold gap-2 ${plan.popular ? "shadow-lg shadow-primary/20" : ""}`}
                    variant={plan.popular ? "default" : "outline"}
                  >
                    Get Started <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
