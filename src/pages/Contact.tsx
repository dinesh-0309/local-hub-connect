import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@servibook.com" },
  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
  { icon: MapPin, label: "Address", value: "123 Service Lane, Tech City, TC 10001" },
];

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="bg-gradient-hero py-12">
        <div className="container text-center">
          <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl">Contact Us</h1>
          <p className="mt-2 text-primary-foreground/70">We'd love to hear from you</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}>
                  <Card className="border-border bg-card shadow-card">
                    <CardContent className="flex items-center gap-4 p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                        <item.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        <p className="font-medium text-foreground">{item.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              {/* Map placeholder */}
              <Card className="border-border bg-card shadow-card overflow-hidden">
                <div className="h-48 bg-muted flex items-center justify-center">
                  <MapPin className="h-8 w-8 text-muted-foreground" />
                  <span className="ml-2 text-sm text-muted-foreground">Map View</span>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="border-border bg-card shadow-card">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">Send us a Message</h2>
                  {sent ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <Send className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-lg font-semibold text-foreground">Message Sent!</p>
                      <p className="mt-2 text-sm text-muted-foreground">We'll respond within 24 hours.</p>
                      <Button className="mt-4" variant="outline" onClick={() => setSent(false)}>Send Another</Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div><Label htmlFor="cname">Name</Label><Input id="cname" placeholder="Your name" className="mt-1.5" required /></div>
                        <div><Label htmlFor="cemail">Email</Label><Input id="cemail" type="email" placeholder="you@example.com" className="mt-1.5" required /></div>
                      </div>
                      <div><Label htmlFor="csubject">Subject</Label><Input id="csubject" placeholder="How can we help?" className="mt-1.5" required /></div>
                      <div><Label htmlFor="cmessage">Message</Label><Textarea id="cmessage" placeholder="Tell us more..." className="mt-1.5 min-h-[120px]" required /></div>
                      <Button type="submit" size="lg" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-button">
                        <Send className="mr-2 h-4 w-4" /> Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
