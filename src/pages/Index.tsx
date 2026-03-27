import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Star, ChevronRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, services, testimonials } from "@/data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const Index = () => {
  const [search, setSearch] = useState("");

  const featuredServices = services.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-6xl">
              Book Trusted Local Services{" "}
              <span className="relative">
                Easily
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 8C40 2 160 2 198 8" stroke="hsl(45 90% 65%)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/80 md:text-xl">
              Connect with verified professionals for all your home service needs. Fast booking, quality work, guaranteed satisfaction.
            </p>
            <div className="mt-8 flex items-center gap-2 mx-auto max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search for a service..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-12 pl-10 bg-card text-foreground border-0 shadow-card text-base"
                />
              </div>
              <Link to={`/services${search ? `?q=${encodeURIComponent(search)}` : ""}`}>
                <Button size="lg" className="h-12 bg-foreground text-background hover:bg-foreground/90 shadow-button">
                  Search
                </Button>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-primary-foreground/70">
              {["Verified Pros", "Instant Booking", "Satisfaction Guaranteed"].map((t) => (
                <span key={t} className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4" /> {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Services</span>
            <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Browse by Category</h2>
            <p className="mt-3 text-muted-foreground">Find the right professional for every need</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div key={cat.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Link to={`/services?category=${encodeURIComponent(cat.name)}`}>
                    <Card className="group cursor-pointer border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                      <CardContent className="flex flex-col items-center gap-3 p-6">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110" style={{ background: `hsl(${cat.color} / 0.1)` }}>
                          <Icon className="h-7 w-7" style={{ color: `hsl(${cat.color})` }} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">{cat.name}</span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 bg-secondary/50">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">Popular</span>
              <h2 className="mt-2 text-3xl font-bold text-foreground">Featured Services</h2>
            </div>
            <Link to="/services" className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex">
              View all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((svc, i) => {
              const catData = categories.find((c) => c.name === svc.category);
              const Icon = catData?.icon || Star;
              return (
                <motion.div key={svc.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                  <Card className="group overflow-hidden border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                    <div className="h-2 bg-gradient-primary" />
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `hsl(${catData?.color || "220 72% 45%"} / 0.1)` }}>
                          <Icon className="h-5 w-5" style={{ color: `hsl(${catData?.color || "220 72% 45%"})` }} />
                        </div>
                        <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {svc.rating}
                        </span>
                      </div>
                      <h3 className="mt-3 font-semibold text-foreground">{svc.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{svc.description}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">${svc.price}</span>
                        <Link to={`/booking/${svc.id}`}>
                          <Button size="sm" className="bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-button">
                            Book Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
          <Link to="/services" className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden">
            View all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Testimonials</span>
            <h2 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">What Our Customers Say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.div key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Card className="border-border bg-card shadow-card h-full">
                  <CardContent className="flex flex-col gap-4 p-6">
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
                    <div className="mt-auto">
                      <p className="font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container">
          <div className="rounded-2xl bg-gradient-hero p-10 md:p-16 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">Ready to Get Started?</h2>
            <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto">
              Join thousands of happy customers who trust ServiBook for their home service needs.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link to="/services">
                <Button size="lg" className="bg-card text-foreground hover:bg-card/90 font-semibold">
                  Browse Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
