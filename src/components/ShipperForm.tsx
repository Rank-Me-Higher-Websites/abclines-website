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
    try {
      const response = await fetch("https://cdlagency.app.n8n.cloud/webhook/c1bf1bc7-a5d7-48e6-9c1d-3dc4d6abdee9", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Shipper - Free Shipping Quote",
          fullName: data.fullName,
          phone: data.phone,
          email: data.email,
          pickupLocation: data.pickupLocation,
          deliveryLocation: data.deliveryLocation,
          additionalInfo: data.additionalInfo || "",
        }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      toast.success("Quote request submitted! Our team will reach out within 24 hours.", {
        description: "We'll prepare a custom rate based on your shipment details.",
      });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="bg-card-gradient border border-border rounded-xl sm:rounded-2xl p-4 sm:p-8">
      <h3 className="text-base sm:text-xl font-bold text-foreground mb-1 sm:mb-2">Get a Free Shipping Quote</h3>
      <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-6">Tell us about your freight — we'll send a custom rate within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-4">
          <FormField control={form.control} name="fullName" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Full Name *</FormLabel>
              <FormControl><Input placeholder="Jane Doe" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4">
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Phone *</FormLabel>
                <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Email *</FormLabel>
                <FormControl><Input placeholder="jane@company.com" type="email" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4">
            <FormField control={form.control} name="pickupLocation" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Pickup *</FormLabel>
                <FormControl><Input placeholder="Chicago, IL" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="deliveryLocation" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Delivery *</FormLabel>
                <FormControl><Input placeholder="Dallas, TX" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <div className="hidden sm:block">
            <FormField control={form.control} name="additionalInfo" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs sm:text-sm">Additional Info</FormLabel>
                <FormControl>
                  <Textarea placeholder="Any special requirements, freight details..." {...field} className="bg-secondary border-border resize-none" rows={2} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <Button type="submit" variant="hero" size="lg" className="w-full py-4 sm:py-6 text-sm sm:text-base mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Get a Free Quote"}
            {!isSubmitting && <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ShipperForm;
