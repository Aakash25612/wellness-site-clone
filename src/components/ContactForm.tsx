import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);

  const to = "Loretta@firstresponderpsych.com";
  const subject = encodeURIComponent("Holistic Wellness Program inquiry");
  const body = encodeURIComponent(message);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setTried(true);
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
            <div>
              <label className="block text-foreground text-sm font-medium mb-2">
                Message
              </label>
              <Textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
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

          {tried && (
            <p className="mt-4 text-center text-foreground/80">
              Email app didn't open? Send with{" "}
              <a target="_blank" rel="noreferrer" className="text-accent hover:underline"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`}>Gmail</a>
              {" "}or{" "}
              <a target="_blank" rel="noreferrer" className="text-accent hover:underline"
                href={`https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${subject}&body=${body}`}>Outlook</a>
              , or write to{" "}
              <a href={`mailto:${to}`} className="text-accent hover:underline">{to}</a>
            </p>
          )}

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
