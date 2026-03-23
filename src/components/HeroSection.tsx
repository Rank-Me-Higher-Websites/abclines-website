import { ArrowRight, Phone, TrendingUp, DollarSign, MapPin, Truck, Check } from "lucide-react";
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
    <div className="bg-background/80 backdrop-blur-md border border-border rounded-xl sm:rounded-2xl p-2.5 sm:p-6">
      <h3 className="text-xs sm:text-lg font-bold text-foreground mb-0.5 sm:mb-1">Start Driving With Us</h3>
      <p className="text-muted-foreground text-[9px] sm:text-xs mb-1.5 sm:mb-5">Quick form — we'll call you within 24 hours.</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-1 sm:space-y-3">
          <div className="grid grid-cols-2 gap-1 sm:gap-3">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem className="space-y-0.5 sm:space-y-1.5">
                <FormLabel className="text-[9px] sm:text-xs">Full Name *</FormLabel>
                <FormControl><Input placeholder="John Smith" {...field} className="bg-secondary/60 border-border h-6 sm:h-9 text-[10px] sm:text-sm" data-testid="input-name" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem className="space-y-0.5 sm:space-y-1.5">
                <FormLabel className="text-[9px] sm:text-xs">Phone *</FormLabel>
                <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary/60 border-border h-6 sm:h-9 text-[10px] sm:text-sm" data-testid="input-phone" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <div className="grid grid-cols-2 gap-1 sm:gap-3">
            <FormField control={form.control} name="truckModel" render={({ field }) => (
              <FormItem className="space-y-0.5 sm:space-y-1.5">
                <FormLabel className="text-[9px] sm:text-xs">Truck Model</FormLabel>
                <FormControl><Input placeholder="e.g. Freightliner" {...field} className="bg-secondary/60 border-border h-6 sm:h-9 text-[10px] sm:text-sm" data-testid="input-truck-model" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="state" render={({ field }) => (
              <FormItem className="space-y-0.5 sm:space-y-1.5">
                <FormLabel className="text-[9px] sm:text-xs">State</FormLabel>
                <FormControl><Input placeholder="e.g. Illinois" {...field} className="bg-secondary/60 border-border h-6 sm:h-9 text-[10px] sm:text-sm" data-testid="input-state" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
          <FormField control={form.control} name="yearsExperience" render={({ field }) => (
            <FormItem className="space-y-0.5 sm:space-y-1.5">
              <FormLabel className="text-[9px] sm:text-xs">CDL-A Experience (min 2 years) *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary/60 border-border h-6 sm:h-9 text-[10px] sm:text-sm" data-testid="select-experience">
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
          <p className="text-[8px] sm:text-[10px] text-muted-foreground leading-tight">
            1099 position — business corporation required. $2,500 escrow.
          </p>
          <Button type="submit" variant="hero" size="lg" className="w-full py-2 sm:py-5 text-[10px] sm:text-sm mt-0 sm:mt-1" disabled={isSubmitting} data-testid="button-submit">
            {isSubmitting ? "Submitting..." : "Get Started Today"}
            {!isSubmitting && <ArrowRight className="w-3 sm:w-4 h-3 sm:h-4 ml-1" />}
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
    <section className="relative flex items-start min-h-[100svh] sm:min-h-0">
      <div className="absolute inset-0">
        <img src={heroTrucks} alt="ABC Lines fleet of semi trucks" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-6 pt-2 sm:pt-6 pb-2 sm:pb-14 flex flex-col justify-between min-h-[100svh] sm:min-h-0 sm:block">
        <div>
          <div
            className={`mb-1.5 sm:mb-8 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Mobile: logo + badge in one row */}
            <div className="flex sm:hidden items-center justify-between w-full">
              <img src={abcLogo} alt="ABC Lines logo" className="h-7 w-auto" />
              <div className="inline-flex items-center gap-1 badge-urgency px-1.5 py-0.5 rounded-full text-[7px] font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite]">
                <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                Trusted Since 2020 · Woodridge, IL
              </div>
            </div>
            {/* Tablet: logo left, badge centered */}
            <div className="hidden sm:block lg:hidden relative">
              <img src={abcLogo} alt="ABC Lines logo" className="h-20 w-auto" />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="inline-flex items-center gap-2 badge-urgency px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite] pointer-events-auto">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Trusted Since 2020 · Woodridge, IL
                </div>
              </div>
            </div>
            {/* Desktop: logo + both badges */}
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
          <div className="hidden sm:flex justify-center lg:hidden mb-4">
            <div className="inline-flex items-center gap-1.5 badge-urgency px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[9px] sm:text-xs font-bold uppercase tracking-wider animate-[badge-pulse_3s_ease-in-out_infinite_0.5s]">
              <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-primary animate-pulse" />
              Now Hiring Drivers & Accepting Freight
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-2 sm:gap-4 lg:gap-12 items-center flex-1 sm:flex-none">
          {/* Left on desktop, Below on mobile - Copy */}
          <div
            className={`order-2 lg:order-1 text-center lg:text-left transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h1 className="text-lg sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] mb-1 sm:mb-6">
              Owner-Operators,
              <br />
              <span className="text-highlight">Your Truck. Your Business. Our Loads.</span>
            </h1>

            {/* Mobile: ultra-compact info */}
            <div className="sm:hidden">
              <div className="grid grid-cols-4 gap-1 mb-1.5">
                {[
                  { icon: DollarSign, label: "80%", sub: "Gross" },
                  { icon: TrendingUp, label: "$8K+", sub: "/Week" },
                  { icon: MapPin, label: "50", sub: "States" },
                  { icon: Truck, label: "No-Touch", sub: "Dry Van" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center bg-secondary/60 backdrop-blur-sm rounded-md px-1 py-1 border border-border/40">
                    <item.icon className="w-3 h-3 text-green mb-0.5" />
                    <p className="text-[9px] font-bold text-foreground leading-none">{item.label}</p>
                    <p className="text-[7px] text-muted-foreground leading-none">{item.sub}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-x-2 gap-y-0.5 mb-1.5 text-[8px] text-muted-foreground">
                <span className="flex items-center gap-0.5"><Check className="w-2.5 h-2.5 text-green" />$2K sign-up bonus</span>
                <span className="flex items-center gap-0.5"><Check className="w-2.5 h-2.5 text-green" />$2.5K referral</span>
                <span className="flex items-center gap-0.5"><Check className="w-2.5 h-2.5 text-green" />Fuel cards & ELD</span>
                <span className="flex items-center gap-0.5"><Check className="w-2.5 h-2.5 text-green" />Insurance incl.</span>
              </div>
              <div className="flex gap-1.5 mb-1">
                <Button variant="hero" size="sm" className="flex-1 py-2 text-[10px]" asChild>
                  <a href="#driver-form">
                    I'm a Driver <ArrowRight className="w-3 h-3 ml-0.5" />
                  </a>
                </Button>
                <Button variant="heroOutline" size="sm" className="flex-1 py-2 text-[10px]" asChild>
                  <a href="tel:16302965235">
                    Call Us <Phone className="w-3 h-3 ml-0.5" />
                  </a>
                </Button>
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[8px]">
                <a href="tel:16302965235" className="flex items-center gap-0.5 text-muted-foreground">
                  <Phone className="w-2.5 h-2.5" />
                  <span className="font-semibold">1-630-296-5235</span>
                </a>
                <span className="text-border">|</span>
                <span className="text-muted-foreground">Mon-Fri 6AM-8PM</span>
              </div>
            </div>

            {/* Desktop/Tablet: full info */}
            <div className="hidden sm:block">
              <p className="text-lg text-muted-foreground max-w-xl mb-5 leading-relaxed mx-auto lg:mx-0">
                ABC Lines partners with CDL-A owner-operators nationwide.
                Keep <span className="text-highlight font-semibold">80% of gross revenue</span> hauling
                <span className="text-foreground font-semibold"> dry van, no-touch freight</span> across all 50 states.
                24/7 dispatch, insurance included, and a team that picks up the phone.
              </p>

              <div className="grid grid-cols-4 gap-2 mb-6 max-w-xl mx-auto lg:mx-0">
                {[
                  { icon: DollarSign, label: "80% Gross", sub: "Revenue" },
                  { icon: TrendingUp, label: "$8K+/Week", sub: "Avg Gross" },
                  { icon: MapPin, label: "All 50 States", sub: "Coverage" },
                  { icon: Truck, label: "No-Touch", sub: "Dry Van" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-secondary/60 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/60">
                    <item.icon className="w-4 h-4 text-green flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground leading-tight">{item.label}</p>
                      <p className="text-[10px] text-muted-foreground leading-tight">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-x-4 gap-y-1 mb-6 text-xs text-muted-foreground max-w-xl mx-auto lg:mx-0">
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green" /> $2,000 sign-up bonus</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green" /> $2,500 referral bonus</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green" /> Fuel cards & ELD</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green" /> Insurance included</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3 text-green" /> Clean inspection bonus</span>
              </div>

              <div className="flex flex-row justify-center lg:justify-start gap-4 mb-6">
                <Button variant="hero" size="lg" className="px-8 py-6 text-base flex-1 max-w-[260px] justify-center" asChild>
                  <a href="#driver-form">
                    I'm a Driver
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </a>
                </Button>
                <Button variant="heroOutline" size="lg" className="px-8 py-6 text-base flex-1 max-w-[260px] justify-center" asChild>
                  <a href="tel:16302965235">
                    Call Us Now
                    <Phone className="w-5 h-5 ml-1" />
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm">
                <a href="tel:16302965235" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Phone className="w-4 h-4" />
                  <span className="font-semibold">1-630-296-5235</span>
                </a>
                <span className="text-border">|</span>
                <span className="text-muted-foreground">Mon-Fri 6AM-8PM MST</span>
                <span className="text-border">|</span>
                <span className="text-green animate-pulse" style={{ textShadow: '0 0 10px hsl(142 60% 45% / 0.5), 0 0 20px hsl(142 60% 45% / 0.2)' }}>10K+ Loads Delivered</span>
              </div>
            </div>
          </div>

          {/* Right on desktop, First on mobile - Form */}
          <div
            className={`order-1 lg:order-2 transition-all duration-700 delay-100 ${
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
