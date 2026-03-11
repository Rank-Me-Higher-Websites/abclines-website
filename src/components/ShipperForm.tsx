import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight } from "lucide-react";

const shipperSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(20)
    .regex(/^[\d\s\-\(\)\+]+$/, "Invalid phone format"),
  email: z.string().trim().email("Valid email required").max(255),
  pickupLocation: z.string().trim().min(2, "Pickup location is required").max(200),
  deliveryLocation: z.string().trim().min(2, "Delivery location is required").max(200),
  additionalInfo: z.string().trim().max(500).optional(),
});

type ShipperFormData = z.infer<typeof shipperSchema>;

const ShipperForm = () => {
  const form = useForm<ShipperFormData>({
    resolver: zodResolver(shipperSchema),
    defaultValues: {
      fullName: "", phone: "", email: "",
      pickupLocation: "", deliveryLocation: "", additionalInfo: "",
    },
  });

  const onSubmit = async (data: ShipperFormData) => {
    void data;
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Quote request submitted! Our team will reach out within 24 hours.", {
      description: "We'll prepare a custom rate based on your shipment details.",
    });
    form.reset();
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="bg-card-gradient border border-border rounded-2xl p-5 sm:p-8">
      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">Get a Free Shipping Quote</h3>
      <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6">Tell us about your freight — we'll send a custom rate within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
          <FormField control={form.control} name="fullName" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Full Name *</FormLabel>
              <FormControl><Input placeholder="Jane Doe" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Phone *</FormLabel>
                <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Email *</FormLabel>
                <FormControl><Input placeholder="jane@company.com" type="email" {...field} className="bg-secondary border-border" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <FormField control={form.control} name="pickupLocation" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Pickup Location *</FormLabel>
              <FormControl><Input placeholder="e.g., Chicago, IL" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="deliveryLocation" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Delivery Location *</FormLabel>
              <FormControl><Input placeholder="e.g., Dallas, TX" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="additionalInfo" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Additional Info</FormLabel>
              <FormControl>
                <Textarea placeholder="Any special requirements, freight details, or questions..." {...field} className="bg-secondary border-border resize-none" rows={3} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <Button type="submit" variant="hero" size="lg" className="w-full py-5 sm:py-6 text-sm sm:text-base mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Get a Free Quote"}
            {!isSubmitting && <ArrowRight className="w-5 h-5 ml-1" />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ShipperForm;
