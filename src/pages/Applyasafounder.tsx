import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import { Shield, CheckCircle } from "lucide-react";
import { useEffect } from "react";

const Applyasafounder = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <Layout>
      <section className="min-h-screen bg-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* LEFT SIDE – Messaging */}
            <div className="max-w-xl">

              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Have you got a business idea, capital — but no structure or
                know-how on how to implement and bring it to life?
              </h1>

              <h2 className="text-2xl md:text-3xl font-semibold text-primary mb-6">
                We can help you validate your business idea
              </h2>

              <h3 className="text-lg md:text-xl font-medium text-muted-foreground mb-8">
                You are not paying for time. You are paying to avoid expensive mistakes.
              </h3>

              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 mt-1" />
                <span>100% confidential. Serious founders only.</span>
              </div>
            </div>

            {/* RIGHT SIDE – NEW FORM */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-full"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
                <iframe
                  data-tally-src="https://tally.so/r/b5lk7E?transparentBackground=1"
                  width="100%"
                  height="850"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title="Idea Founder Questionnaire Form"
                  className="w-full"
                ></iframe>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Applyasafounder;