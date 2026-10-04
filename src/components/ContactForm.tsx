import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, email, phone, message } = formData;
    const subject = `Holistic Wellness Program inquiry - ${firstName} ${lastName}`;
    const body = `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`;
    window.location.href = `mailto:Loretta@firstresponderpsych.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl text-navy font-medium mb-4">
              Interested in our Holistic Wellness Program?
            </h2>
            <p className="text-foreground/80 text-lg">
              If you're ready to begin healing from trauma and reclaim your resilience, contact us today to schedule your intake and learn more about our Intensive Outpatient Program.
            </p>
            <p className="text-navy font-medium mt-4">
              We're here when you're ready.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-foreground text-sm font-medium mb-2">
                  First name<span className="text-destructive">*</span>
                </label>
                <Input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="bg-card border-border"
                />
              </div>
              <div>
                <label className="block text-foreground text-sm font-medium mb-2">
                  Last name<span className="text-destructive">*</span>
                </label>
                <Input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="bg-card border-border"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-foreground text-sm font-medium mb-2">
                Email<span className="text-destructive">*</span>
              </label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-card border-border"
              />
            </div>
            
            <div>
              <label className="block text-foreground text-sm font-medium mb-2">
                Phone
              </label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-card border-border"
              />
            </div>
            
            <div>
              <label className="block text-foreground text-sm font-medium mb-2">
                Message
              </label>
              <Textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-card border-border resize-none"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full bg-navy text-cream hover:bg-navy-light py-6 text-lg font-medium uppercase tracking-wider"
            >
              Submit
            </Button>
          </form>
          
          <div className="mt-10 text-center">
            <p className="text-navy font-semibold text-lg">
              Need help right now? 24/7 CALL{" "}
              <a href="tel:888-797-4268" className="text-accent hover:underline">
                888-797-4268
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
