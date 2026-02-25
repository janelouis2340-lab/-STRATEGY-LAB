import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import { useState } from "react";
import { ChevronRight, HelpCircle, Search, Filter } from "lucide-react";

const faqs = [
  {
    category: "Eligibility & Fit",
    questions: [
      {
        question: "Who do you work with, or who is this for?",
        answer: `We work with:
• Revenue-generating SMEs that are actively operational but seeking structured growth.
• Founder-led businesses with decision-making authority.
• Companies/businesses with a clear competitive positioning.
• Businesses operating in or serving Lagos.

Our focus is on businesses with operational substance and realistic growth potential.`
      },
      {
        question: "How do I know if my business is a good fit?",
        answer: `You are likely a good fit if:
• You are already generating revenue
• You feel growth is inefficient or stalled
• You are open to structured change
• You have the authority to make decisions
• You are willing to invest in professional advisory`
      },
      {
        question: "What types of businesses do you not work with?",
        answer: `We do not typically work with:
• Idea-stage entrepreneurs seeking casual brainstorming
• Highly commoditized businesses competing primarily on price
• Businesses unwilling to implement structured change
• Operators without visibility into their revenue or operations
• Individuals seeking low-cost tactical services only

Our work requires seriousness, openness, and execution commitment.`
      },
      {
        question: "Do you work with idea-stage startup founders?",
        answer: `As a rule, we are not inclined toward idea-stage startup founders.

However, we do sometimes work with idea-stage startup founders by exception through our Founder Concept Evaluation Session, which is a paid session, unlike the Business Diagnostic Session, which is free.

The Founder Concept Evaluation Session is for serious founders who want structured assessment and execution planning for their ideas.`
      },
      {
        question: "Why only Lagos businesses?",
        answer: `We are currently focused on Lagos-based businesses to maintain proximity, contextual awareness, and execution alignment.`
      }
    ]
  },
  {
    category: "The Diagnostic Process",
    questions: [
      {
        question: "What exactly is a Business Diagnostic Session?",
        answer: `A Business Diagnostic Session is a structured session where we examine how your business currently acquires customers, converts sales, and retains revenue.

During this session, we try to identify structural gaps, inefficiencies, and missed growth opportunities in your business. At the end of the session, we determine whether our interventions can make a meaningful impact on your business needs.

Our Business Diagnostic Session is not a motivational session for superficial chit-chat or a general advice call. Prospects often leave feeling they have received genuine, helpful pointers, even if they decide not to use our services.`
      },
      {
        question: "What is the cost of the Business Diagnostic Session?",
        answer: `The Business Diagnostic Session is free. It is a 30–45 minute call that helps determine fit and identify whether a structured growth engagement makes sense for the client.`
      },
      {
        question: "How long after submitting my information will I receive a response?",
        answer: `We typically respond within 24–48 hours.

Submitting the Business Diagnostic application allows us to review your business structure, current stage, and overall fit for our advisory model.

If there is clear alignment, you will receive an email with a booking link to schedule your diagnostic session.

If we determine that your business is not the right fit at this time, we will notify you accordingly.`
      },
      {
        question: "What happens after the diagnostic call?",
        answer: `If there is a clear opportunity for structured improvement, we may recommend:
• A Paid Growth Blueprint
• A Strategic Execution Plan
• Ongoing advisory support

Every engagement is customized based on operational complexity and growth opportunity.`
      }
    ]
  },
  {
    category: "Services & Execution",
    questions: [
      {
        question: "Is this a marketing agency?",
        answer: `No.

We are not a social media agency, ad management service, or branding vendor.
We do not sell isolated marketing tactics as standalone solutions.

Our focus is on diagnosing structural growth inefficiencies and designing execution systems that improve revenue clarity, scalability, and predictability.

While marketing channels may form part of a broader execution architecture template designed for a client, they are never the starting point.`
      },
      {
        question: "Do you execute the work or only provide strategy?",
        answer: `Both options may be available, depending on the scope of the client's business needs.

Some clients require structured guidance only.
Others may require implementation support or ongoing advisory.

The engagement level is determined after evaluation.`
      },
      {
        question: "Why is the Founder Concept Evaluation Session paid?",
        answer: `Because structured evaluation requires depth.

A Founder Concept Evaluation Session covers:
• Market viability
• Revenue model clarity
• Competitive positioning
• Execution feasibility
• Risk exposure
• Initial go-to-market direction

Thus, the session is designed for founders prepared to invest time and capital into execution.`
      },
      {
        question: "Can you help with fundraising?",
        answer: `In select cases, we may support strategic positioning, funding preparation, and professional introductions to financiers in exchange for a fee or some form of equity, after foundational structure is in place.

Fundraising support is not offered without prior strategic engagement.`
      }
    ]
  },
  {
    category: "Expectations & Outcomes",
    questions: [
      {
        question: "How quickly can results be seen?",
        answer: `Structural clarity is immediate.

Revenue impact depends on:
• Speed of implementation
• Business type
• Market conditions
• Operational responsiveness

We focus on building systems that ensure the medium-term growth of a business. We are not into short-term hacks.`
      },
      {
        question: "What if my business is not a good fit?",
        answer: `We will simply let you know.

We are selective to ensure alignment and quality of engagement.`
      }
    ]
  }
];

const Faq = () => {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...faqs.map(f => f.category)];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => 
    category.questions.length > 0 && 
    (activeCategory === "All" || category.category === activeCategory)
  );

  return (
    <Layout>
      <section className="py-28 bg-background relative overflow-hidden">
        {/* Enhanced background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(168_50%_20%_/_0.03),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_hsl(168_50%_20%_/_0.03),_transparent_50%)]" />
        
        <div className="relative max-w-4xl mx-auto px-6">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="label-tag mb-4 inline-block px-4 py-2 bg-primary/5 rounded-full"
            >
              ✦ HAVE QUESTIONS? ✦
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
            >
              Frequently Asked{' '}
              <span className="relative">
                <span className="relative z-10">Questions</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary/10 -z-10 rounded-full" />
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
            Everything you need to know about our diagnostic process and engagement model
            </motion.p>
          </motion.div>

          {/* Search and Filter Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-10 space-y-4"
          >
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-card border border-primary/10 rounded-xl focus:outline-none focus:border-primary/30 text-foreground placeholder:text-muted-foreground/50 transition-colors"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-primary/10 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {filteredFaqs.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + categoryIndex * 0.1 }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-0.5 flex-1 bg-gradient-to-r from-transparent to-primary/20" />
                  <h2 className="text-sm font-semibold text-primary tracking-wider">
                    {category.category.toUpperCase()}
                  </h2>
                  <div className="h-0.5 flex-1 bg-gradient-to-l from-transparent to-primary/20" />
                </div>

                {/* Questions */}
                <div className="space-y-3">
                  {category.questions.map((faq, index) => {
                    const questionId = `${category.category}-${index}`;
                    const isActive = activeQuestion === questionId;

                    return (
                      <motion.div
                        key={questionId}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 * index }}
                        className="group"
                      >
                        <div
                          className={`premium-card overflow-hidden transition-all duration-300 ${
                            isActive ? "ring-1 ring-primary/20" : ""
                          }`}
                        >
                          {/* Question Button */}
                          <button
                            onClick={() => setActiveQuestion(isActive ? null : questionId)}
                            className="w-full p-6 text-left flex items-start gap-4 hover:bg-primary/5 transition-colors"
                          >
                            <div className="relative mt-0.5">
                              <div className={`w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center transition-all duration-300 ${
                                isActive ? "bg-primary/20" : ""
                              }`}>
                                <HelpCircle className={`w-4 h-4 text-primary transition-transform duration-300 ${
                                  isActive ? "rotate-180" : ""
                                }`} />
                              </div>
                              {isActive && (
                                <span className="absolute inset-0 rounded-lg bg-primary/20 animate-ping opacity-20" />
                              )}
                            </div>
                            
                            <span className="flex-1 font-medium text-foreground">
                              {faq.question}
                            </span>
                            
                            <ChevronRight
                              className={`w-5 h-5 text-muted-foreground transition-all duration-300 flex-shrink-0 ${
                                isActive ? "rotate-90 text-primary" : ""
                              }`}
                            />
                          </button>

                          {/* Answer */}
                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                <div className="px-6 pb-6 pt-2 border-t border-primary/5">
                                  <div className="pl-10">
                                    <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">
                                      {faq.answer}
                                    </div>
                                    
                                    {/* Quick action buttons for relevant FAQs */}
                                    {faq.question.includes("Business Diagnostic Session") && (
                                      <div className="mt-4 flex gap-3">
                                        <button className="text-xs px-3 py-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
                                          Book Diagnostic Session →
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          {/* No results state */}
          {filteredFaqs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary/40" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No questions found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or filter to find what you're looking for.
              </p>
            </motion.div>
          )}

          {/* Still have questions CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Please chat to our friendly team.
              </p>
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all group">
                <span className="flex items-center gap-2">
                  Get in touch
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Faq;