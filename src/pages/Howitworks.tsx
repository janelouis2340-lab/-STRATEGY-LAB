import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const Howitworks = () => {
  return (
    <Layout>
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
    </Layout>
  );
};

export default Howitworks;