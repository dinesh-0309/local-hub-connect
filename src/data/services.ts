import { Zap, Droplets, Sparkles, Wind, Star, Paintbrush, Shield, Truck } from "lucide-react";

export interface ServiceData {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  icon: string;
  provider: string;
}

export const categories = [
  { name: "Electrician", icon: Zap, color: "220 72% 45%" },
  { name: "Plumber", icon: Droplets, color: "200 80% 55%" },
  { name: "Cleaning", icon: Sparkles, color: "160 60% 45%" },
  { name: "AC Repair", icon: Wind, color: "180 60% 50%" },
  { name: "Painting", icon: Paintbrush, color: "30 80% 55%" },
  { name: "Pest Control", icon: Shield, color: "0 65% 50%" },
  { name: "Moving", icon: Truck, color: "270 50% 55%" },
  { name: "Appliance", icon: Star, color: "45 80% 50%" },
];

export const services: ServiceData[] = [
  { id: "1", name: "Electrical Wiring & Repair", category: "Electrician", price: 49, rating: 4.8, reviews: 234, description: "Complete home electrical wiring, repairs, and safety inspections by certified electricians.", icon: "Zap", provider: "Mike's Electric" },
  { id: "2", name: "Pipe Leak Fix", category: "Plumber", price: 39, rating: 4.7, reviews: 189, description: "Fast and reliable pipe leak detection and repair services for your home.", icon: "Droplets", provider: "Quick Plumb Co" },
  { id: "3", name: "Deep Home Cleaning", category: "Cleaning", price: 79, rating: 4.9, reviews: 412, description: "Thorough deep cleaning service covering every corner of your home.", icon: "Sparkles", provider: "CleanPro Services" },
  { id: "4", name: "AC Service & Repair", category: "AC Repair", price: 59, rating: 4.6, reviews: 156, description: "Professional AC servicing, gas refill, and repair for all brands.", icon: "Wind", provider: "CoolAir Solutions" },
  { id: "5", name: "Switchboard Installation", category: "Electrician", price: 89, rating: 4.5, reviews: 98, description: "Modern switchboard installation with safety circuit breakers.", icon: "Zap", provider: "PowerUp Electricals" },
  { id: "6", name: "Bathroom Plumbing", category: "Plumber", price: 69, rating: 4.8, reviews: 203, description: "Complete bathroom plumbing installation and repair services.", icon: "Droplets", provider: "FlowFix Plumbing" },
  { id: "7", name: "Office Cleaning", category: "Cleaning", price: 129, rating: 4.7, reviews: 167, description: "Professional office cleaning with sanitization services.", icon: "Sparkles", provider: "CleanPro Services" },
  { id: "8", name: "AC Installation", category: "AC Repair", price: 149, rating: 4.9, reviews: 89, description: "Expert split & window AC installation with warranty.", icon: "Wind", provider: "CoolAir Solutions" },
  { id: "9", name: "Interior Painting", category: "Painting", price: 199, rating: 4.6, reviews: 145, description: "Premium interior wall painting with quality paints and finish.", icon: "Paintbrush", provider: "ColorCraft Painters" },
  { id: "10", name: "Termite Treatment", category: "Pest Control", price: 99, rating: 4.7, reviews: 112, description: "Effective anti-termite treatment for your home.", icon: "Shield", provider: "BugFree Solutions" },
  { id: "11", name: "Home Shifting", category: "Moving", price: 299, rating: 4.5, reviews: 78, description: "Safe and secure home relocation with packing services.", icon: "Truck", provider: "SwiftMove Logistics" },
  { id: "12", name: "Washing Machine Repair", category: "Appliance", price: 45, rating: 4.8, reviews: 198, description: "Expert repair for all washing machine brands and models.", icon: "Star", provider: "FixIt Appliances" },
];

export const testimonials = [
  { name: "Sarah Johnson", role: "Homeowner", text: "ServiBook made it incredibly easy to find a reliable electrician. The booking process was seamless and the service was top-notch!", rating: 5 },
  { name: "David Chen", role: "Business Owner", text: "We use ServiBook for all our office maintenance needs. The quality of professionals and the ease of scheduling is unmatched.", rating: 5 },
  { name: "Priya Patel", role: "Apartment Resident", text: "I've booked cleaning and plumbing services multiple times. Always professional, always on time. Highly recommend!", rating: 4 },
];
