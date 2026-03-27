import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Calendar, Clock, MapPin, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarPicker } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services, categories } from "@/data/services";
import { toast } from "sonner";

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

const BookingPage = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const catData = categories.find((c) => c.name === service?.category);
  const Icon = catData?.icon || Star;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState(false);

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground">Service not found</h1>
          <Link to="/services"><Button className="mt-4">Browse Services</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || !date || !time) {
      toast.error("Please fill in all fields");
      return;
    }
    setBooked(true);
    toast.success("Booking confirmed!");
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-md text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Booking Confirmed!</h1>
            <p className="mt-3 text-muted-foreground">Your booking for <strong>{service.name}</strong> has been confirmed.</p>
            <Card className="mt-6 border-border bg-card shadow-card text-left">
              <CardContent className="p-5 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-medium text-foreground">{service.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium text-foreground">{date && format(date, "PPP")}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Time</span><span className="font-medium text-foreground">{time}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Price</span><span className="font-bold text-primary">${service.price}</span></div>
              </CardContent>
            </Card>
            <div className="mt-6 flex gap-3 justify-center">
              <Link to="/"><Button variant="outline">Go Home</Button></Link>
              <Link to="/services"><Button className="bg-gradient-primary text-primary-foreground">Browse More</Button></Link>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container py-10">
        <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to services
        </Link>
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Service Info */}
          <div className="lg:col-span-2">
            <Card className="border-border bg-card shadow-card sticky top-24">
              <div className="h-2 bg-gradient-primary rounded-t-lg" />
              <CardContent className="p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: `hsl(${catData?.color || "220 72% 45%"} / 0.1)` }}>
                  <Icon className="h-7 w-7" style={{ color: `hsl(${catData?.color || "220 72% 45%"})` }} />
                </div>
                <h2 className="mt-4 text-xl font-bold text-foreground">{service.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{service.provider}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium text-foreground">{service.rating}</span>
                  <span className="text-xs text-muted-foreground">({service.reviews} reviews)</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-primary">${service.price}</span>
                  <span className="text-sm text-muted-foreground">/ service</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-3">
            <Card className="border-border bg-card shadow-card">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-6">Book This Service</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1.5" />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" placeholder="123 Main St, City" value={address} onChange={(e) => setAddress(e.target.value)} className="mt-1.5" />
                  </div>
                  <div>
                    <Label>Preferred Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className={cn("w-full mt-1.5 justify-start text-left font-normal", !date && "text-muted-foreground")}>
                          <Calendar className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarPicker mode="single" selected={date} onSelect={setDate} disabled={(d) => d < new Date()} initialFocus className="p-3 pointer-events-auto" />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>Preferred Time</Label>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button type="button" key={slot} onClick={() => setTime(slot)} className={cn("flex items-center justify-center gap-1 rounded-lg border px-3 py-2 text-sm transition-colors", time === slot ? "border-primary bg-primary/5 text-primary font-medium" : "border-border text-muted-foreground hover:border-primary/50")}>
                          <Clock className="h-3 w-3" /> {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-gradient-primary text-primary-foreground hover:opacity-90 shadow-button">
                    <MapPin className="mr-2 h-4 w-4" /> Confirm Booking — ${service.price}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BookingPage;
