import Layout from "@/components/Layout";

const Terms = () => {
  return (
    <Layout>
      <section className="hero-gradient relative">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-24 text-center">
          <span className="label-tag mb-4 inline-block">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-hero-foreground">Terms of Service</h1>
          <p className="text-hero-muted mt-4">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-6 space-y-10">
          {[
            {
              title: "1. Acceptance of Terms",
              content: "By accessing or using the Strategy Lab website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services."
            },
            {
              title: "2. Services",
              content: "Strategy Lab provides business diagnostic sessions and growth consulting services. Our services are advisory in nature, and we do not guarantee specific results or outcomes. All recommendations are based on our professional assessment and should be evaluated by you before implementation."
            },
            {
              title: "3. Application & Selection",
              content: "Submitting an application does not guarantee acceptance into our program. We reserve the right to accept or decline any applicant at our sole discretion. Our selection process is designed to ensure mutual fit and the best possible outcomes."
            },
            {
              title: "4. Confidentiality",
              content: "All information shared during diagnostic sessions will be treated as confidential. We will not share your business information with third parties without your explicit consent. Similarly, you agree not to share proprietary methodologies or frameworks provided during our sessions."
            },
            {
              title: "5. Payment Terms",
              content: "Payment details and terms will be communicated during the application process. All fees are non-refundable unless otherwise stated. We reserve the right to modify pricing with reasonable notice."
            },
            {
              title: "6. Intellectual Property",
              content: "All content, materials, and methodologies provided by Strategy Lab remain our intellectual property. You may not reproduce, distribute, or create derivative works from our materials without written consent."
            },
            {
              title: "7. Limitation of Liability",
              content: "Strategy Lab shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the fees paid for the applicable services."
            },
            {
              title: "8. Contact",
              content: "For questions regarding these terms, please contact us at hello@strategylab.com."
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Terms;
