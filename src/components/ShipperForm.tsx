import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight } from "lucide-react";

const shipperSchema = z.object({
  companyName: z.string().trim().min(2, "Company name is required").max(100),
  contactName: z.string().trim().min(2, "Contact name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(20)
    .regex(/^[\d\s\-\(\)\+]+$/, "Invalid phone format"),
  email: z.string().trim().email("Valid email required").max(255),
  freightType: z.string().min(1, "Select freight type"),
  primaryLanes: z.string().trim().min(2, "Describe your primary lanes").max(500),
  monthlyVolume: z.string().min(1, "Select monthly volume"),
});

type ShipperFormData = z.infer<typeof shipperSchema>;

const ShipperForm = () => {
  const form = useForm<ShipperFormData>({
    resolver: zodResolver(shipperSchema),
    defaultValues: {
      companyName: "", contactName: "", phone: "", email: "",
      freightType: "", primaryLanes: "", monthlyVolume: "",
    },
  });

  const onSubmit = (data: ShipperFormData) => {
    void data;
    toast.success("Quote request submitted! Our team will reach out within 24 hours.", {
      description: "We'll prepare a custom rate based on your lanes and volume.",
    });
    form.reset();
  };

  return (
    <div className="bg-card-gradient border border-border rounded-2xl p-8">
      <h3 className="text-xl font-bold text-foreground mb-2">Get a Free Shipping Quote</h3>
      <p className="text-muted-foreground text-sm mb-6">Tell us about your freight — we'll send a custom rate within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField control={form.control} name="companyName" render={({ field }) => (
              <FormItem>
                <FormLabel>Company Name *</FormLabel>
                <FormControl><Input placeholder="Acme Logistics" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="contactName" render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Name *</FormLabel>
                <FormControl><Input placeholder="Jane Doe" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel>Phone *</FormLabel>
                <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email *</FormLabel>
                <FormControl><Input placeholder="jane@acme.com" type="email" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <FormField control={form.control} name="freightType" render={({ field }) => (
            <FormItem>
              <FormLabel>Freight Type *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select freight type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="dry-van">Dry Van (FTL)</SelectItem>
                  <SelectItem value="reefer">Reefer</SelectItem>
                  <SelectItem value="flatbed">Flatbed</SelectItem>
                  <SelectItem value="ltl">LTL</SelectItem>
                  <SelectItem value="expedited">Expedited</SelectItem>
                  <SelectItem value="dedicated">Dedicated</SelectItem>
                  <SelectItem value="intermodal">Intermodal</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="primaryLanes" render={({ field }) => (
            <FormItem>
              <FormLabel>Primary Lanes *</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g., Chicago to Dallas, Midwest regional..." {...field} className="bg-secondary border-border resize-none" rows={3} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="monthlyVolume" render={({ field }) => (
            <FormItem>
              <FormLabel>Monthly Volume *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select volume" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="1-5">1–5 loads/month</SelectItem>
                  <SelectItem value="6-20">6–20 loads/month</SelectItem>
                  <SelectItem value="21-50">21–50 loads/month</SelectItem>
                  <SelectItem value="50+">50+ loads/month</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <Button type="submit" variant="hero" size="lg" className="w-full py-6 text-base mt-2">
            Get a Free Quote
            <ArrowRight className="w-5 h-5 ml-1" />
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ShipperForm;
