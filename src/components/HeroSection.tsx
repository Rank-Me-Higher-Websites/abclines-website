import { ArrowRight, Phone, TrendingUp, DollarSign, MapPin } from "lucide-react";
import AnimatedLines from "./AnimatedLines";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import heroTrucks from "@/assets/hero-trucks.jpg";
import abcLogo from "@/assets/abc-logo.png";
import { useEffect, useState } from "react";


const driverSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(20)
    .regex(/^[\d\s\-\(\)\+]+$/, "Invalid phone format"),
  truckModel: z.string().trim().max(50).optional(),
  state: z.string().trim().max(50).optional(),
  yearsExperience: z.string().min(1, "Select experience level"),
});

type DriverFormData = z.infer<typeof driverSchema>;

const HeroForm = () => {
  const form = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: { name: "", phone: "", truckModel: "", state: "", yearsExperience: "" },
  });

  const onSubmit = async (data: DriverFormData) => {
    try {
      const response = await fetch("https://cdlagency.app.n8n.cloud/webhook/3015c62f-a592-476b-b8db-ecc5e6ed6c47", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Hero - Start Driving With Us",
          name: data.name,
          phone: data.phone,
          truckModel: data.truckModel || "",
          state: data.state || "",
          yearsExperience: data.yearsExperience,
        }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      toast.success("Application submitted! We'll contact you within 24 hours.", {
        description: "Check your phone for a call from our recruiting team.",
      });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again or call us directly.");
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="bg-background/80 backdrop-blur-md border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6">
      <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">Start Driving With Us</h3>
      <p className="text-muted-foreground text-xs mb-3 sm:mb-5">Fill out this quick form — we'll call you within 24 hours.</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-3">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Full Name *</FormLabel>
              <FormControl><Input placeholder="John Smith" {...field} className="bg-secondary/60 border-border h-8 sm:h-9 text-sm" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">Phone Number *</FormLabel>
              <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary/60 border-border h-8 sm:h-9 text-sm" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <div className="grid grid-cols-2 gap-2.5">
            <FormField control={form.control} name="truckModel" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Truck Model</FormLabel>
                <FormControl><Input placeholder="e.g. Freightliner Cascadia" {...field} className="bg-secondary/60 border-border h-8 sm:h-9 text-sm" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="state" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">State</FormLabel>
                <FormControl><Input placeholder="e.g. Illinois" {...field} className="bg-secondary/60 border-border h-8 sm:h-9 text-sm" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <FormField control={form.control} name="yearsExperience" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs">CDL-A Experience (min 2 years) *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary/60 border-border h-8 sm:h-9 text-sm">
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="2-3">2–3 years</SelectItem>
                  <SelectItem value="3-5">3–5 years</SelectItem>
                  <SelectItem value="5-10">5–10 years</SelectItem>
                  <SelectItem value="10+">10+ years</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />
          <p className="text-[10px] text-muted-foreground">
            1099 position — business corporation required. $2,500 escrow applies.
          </p>
          <Button type="submit" variant="hero" size="lg" className="w-full py-4 sm:py-5 text-sm mt-1" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Get Started Today"}
            {!isSubmitting && <ArrowRight className="w-4 h-4 ml-1" />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative flex items-start">
      <div className="absolute inset-0">
        <img src={heroTrucks} alt="ABC Lines fleet of semi trucks" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <AnimatedLines variant="lines" className="z-[1]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-6 sm:pt-6 pb-8 sm:pb-14">
        <div
          className={`mb-4 sm:mb-8 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Mobile: logo + badge in one row */}
          <div className="flex sm:hidden items-center justify-between w-full">
            <img src={abcLogo} alt="ABC Lines logo" className="h-10 w-auto" />
            <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Trusted Since 2020 · Woodridge, IL
            </div>
            <div className="h-10 w-auto invisible" aria-hidden="true">
              <img src={abcLogo} alt="" className="h-10 w-auto" />
            </div>
          </div>
          {/* Tablet: logo left, badge centered across full width */}
          <div className="hidden sm:block lg:hidden relative">
            <img src={abcLogo} alt="ABC Lines logo" className="h-20 w-auto" />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite] pointer-events-auto">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Trusted Since 2020 · Woodridge, IL
              </div>
            </div>
          </div>
          {/* Desktop: logo + both badges inline left */}
          <div className="hidden lg:flex flex-row items-center gap-4">
            <img src={abcLogo} alt="ABC Lines logo" className="h-24 w-auto" />
            <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Trusted Since 2020 · Woodridge, IL
            </div>
            <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite_0.5s]">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Now Hiring Drivers & Accepting Freight
            </div>
          </div>
        </div>
        <div className="flex justify-center lg:hidden mb-4">
          <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite_0.5s]">
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-primary animate-pulse" />
            Now Hiring Drivers & Accepting Freight
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Left - Copy */}
          <div
            className={`order-1 text-center lg:text-left transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] mb-3 sm:mb-6">
              Miles for Drivers.
              <br />
              <span className="text-highlight">Results You Can Count On.</span>
            </h1>

            <p className="text-sm sm:text-lg text-muted-foreground max-w-xl mb-4 sm:mb-8 leading-relaxed mx-auto lg:mx-0">
              ABC Lines delivers top-paying lanes for CDL-A drivers. 
              <span className="text-highlight font-semibold"> Modern equipment</span>, 
              <span className="text-foreground font-semibold"> 99.2% on-time rate</span>, and a team that picks up the phone.
            </p>

            {/* Stat badges */}
            <div className="flex flex-nowrap justify-center lg:justify-start gap-1.5 sm:gap-3 mb-4 sm:mb-8 overflow-x-auto scrollbar-hide">
              {[
                { icon: TrendingUp, text: "$8K+/Week", href: "#driver-form" },
                { icon: DollarSign, text: "80% Gross", href: "#driver-form" },
                { icon: MapPin, text: "50 States", href: "#apply" },
              ].map((badge, i) => (
                <a
                  key={i}
                  href={badge.href}
                  className="group flex items-center gap-1 sm:gap-2 bg-secondary/80 backdrop-blur-sm rounded-full px-2 sm:px-4 py-1 sm:py-2 text-[10px] sm:text-sm font-medium
                    border border-border hover:border-green/50 transition-all duration-300 whitespace-nowrap flex-shrink-0
                    hover:bg-secondary hover:scale-105 hover:shadow-[0_0_20px_hsl(142_60%_45%/0.2)] cursor-pointer"
                >
                  <badge.icon className="w-3 sm:w-4 h-3 sm:h-4 text-green transition-transform duration-300 group-hover:scale-125" />
                  <span className="transition-colors duration-300 group-hover:text-foreground">{badge.text}</span>
                </a>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-2.5 sm:gap-4 mb-4 sm:mb-6">
              <Button variant="hero" size="lg" className="px-5 sm:px-8 py-4 sm:py-6 text-sm sm:text-base sm:flex-1 sm:max-w-[260px] justify-center w-full" asChild>
                <a href="#driver-form">
                  I'm a Driver
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
                </a>
              </Button>
              <Button variant="heroOutline" size="lg" className="px-5 sm:px-8 py-4 sm:py-6 text-sm sm:text-base sm:flex-1 sm:max-w-[260px] justify-center w-full" asChild>
                <a href="tel:16302965235">
                  Call Us Now
                  <Phone className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />
                </a>
              </Button>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-4 text-xs sm:text-sm">
              <a href="tel:16302965235" className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Phone className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
                <span className="font-semibold">1-630-296-5235</span>
              </a>
              <span className="text-border hidden sm:inline">|</span>
              <span className="text-muted-foreground text-[11px] sm:text-sm">Mon-Fri 6AM-8PM MST</span>
              <span className="text-border hidden sm:inline">|</span>
              <span className="text-green text-[11px] sm:text-sm hidden sm:inline animate-pulse" style={{ textShadow: '0 0 10px hsl(142 60% 45% / 0.5), 0 0 20px hsl(142 60% 45% / 0.2)' }}>10K+ Loads Delivered</span>
            </div>
          </div>

          {/* Right - Quick Contact Form */}
          <div
            className={`order-2 transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
            }`}
          >
            <HeroForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
