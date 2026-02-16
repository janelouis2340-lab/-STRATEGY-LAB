import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const ApplicationForm = () => {
  const [form, setForm] = useState({
    fullName: "",
    business: "",
    website: "",
    challenge: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.business || !form.challenge || !form.email) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Application submitted!", description: "We'll review your application and get back to you soon." });
      setForm({ fullName: "", business: "", website: "", challenge: "", email: "" });
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
      <Input
        placeholder="Full Name"
        value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        className="h-12 bg-background border-border"
      />
      <Input
        placeholder="Business / Idea"
        value={form.business}
        onChange={(e) => setForm({ ...form, business: e.target.value })}
        className="h-12 bg-background border-border"
      />
      <Input
        placeholder="Website (optional)"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
        className="h-12 bg-background border-border"
      />
      <Textarea
        placeholder="Biggest Challenge"
        value={form.challenge}
        onChange={(e) => setForm({ ...form, challenge: e.target.value })}
        className="bg-background border-border min-h-[80px]"
      />
      <Input
        placeholder="Email Address"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="h-12 bg-background border-border"
      />
      <Button type="submit" className="w-full h-12 font-semibold" disabled={loading}>
        {loading ? "Submitting..." : "Submit for Review"}
      </Button>
    </form>
  );
};

export default ApplicationForm;
