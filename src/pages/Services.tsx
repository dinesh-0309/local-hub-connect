import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Star, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories, services } from "@/data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: "easeOut" },
  }),
};

const ServicesPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialQuery = searchParams.get("q") || "";

  const [search, setSearch] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const filtered = services.filter((s) => {
    const matchesCategory = !activeCategory || s.category === activeCategory;
    const matchesSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="bg-gradient-hero py-12">
        <div className="container text-center">
          <h1 className="text-3xl font-bold text-primary-foreground md:text-4xl">Our Services</h1>
          <p className="mt-2 text-primary-foreground/70">Find the perfect professional for your needs</p>
          <div className="mt-6 flex items-center gap-2 mx-auto max-w-lg">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search services..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-11 pl-10 bg-card text-foreground border-0" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container">
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
            <button onClick={() => setActiveCategory("")} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${!activeCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
              All
            </button>
            {categories.map((cat) => (
              <button key={cat.name} onClick={() => setActiveCategory(cat.name === activeCategory ? "" : cat.name)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeCategory === cat.name ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                {cat.name}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground">
              <p className="text-lg">No services found.</p>
              <p className="text-sm mt-1">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((svc, i) => {
                const catData = categories.find((c) => c.name === svc.category);
                const Icon = catData?.icon || Star;
                return (
                  <motion.div key={svc.id} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                    <Card className="group overflow-hidden border-border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                      <div className="h-1.5 bg-gradient-primary" />
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ background: `hsl(${catData?.color || "220 72% 45%"} / 0.1)` }}>
                            <Icon className="h-5 w-5" style={{ color: `hsl(${catData?.color || "220 72% 45%"})` }} />
                          </div>
                          <div className="text-right">
                            <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {svc.rating}
                            </span>
                            <span className="text-xs text-muted-foreground">{svc.reviews} reviews</span>
                          </div>
                        </div>
                        <h3 className="mt-3 font-semibold text-foreground">{svc.name}</h3>
                        <p className="mt-1 text-xs text-muted-foreground">{svc.provider}</p>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{svc.description}</p>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-xl font-bold text-primary">${svc.price}</span>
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
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ServicesPage;
