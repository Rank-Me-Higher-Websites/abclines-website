import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight } from "lucide-react";

const ownerOperatorSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone number required").max(20)
    .regex(/^[\d\s\-\(\)\+]+$/, "Invalid phone format"),
  mcNumber: z.string().trim().max(20).optional(),
  yearsExperience: z.string().min(1, "Select experience level"),
});

type OwnerOperatorFormData = z.infer<typeof ownerOperatorSchema>;

const OwnerOperatorForm = () => {
  const form = useForm<OwnerOperatorFormData>({
    resolver: zodResolver(ownerOperatorSchema),
    defaultValues: { name: "", phone: "", mcNumber: "", yearsExperience: "" },
  });

  const onSubmit = async (data: OwnerOperatorFormData) => {
    try {
      const response = await fetch("https://cdlagency.app.n8n.cloud/webhook/3015c62f-a592-476b-b8db-ecc5e6ed6c47", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Owner Operator - Start Driving With Us",
          name: data.name,
          phone: data.phone,
          mcNumber: data.mcNumber || "",
          yearsExperience: data.yearsExperience,
        }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      toast.success("Application submitted! We'll contact you within 24 hours.", {
        description: "Check your phone for a call from our recruiting team.",
      });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="bg-card-gradient border border-border rounded-xl sm:rounded-2xl p-4 sm:p-8">
      <h3 className="text-base sm:text-xl font-bold text-foreground mb-1 sm:mb-2">Start Driving With Us</h3>
      <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-6">Fill out this quick form — we'll call you within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-4">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Full Name *</FormLabel>
              <FormControl><Input placeholder="John Smith" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Phone Number *</FormLabel>
              <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="mcNumber" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">MC# (if applicable)</FormLabel>
              <FormControl><Input placeholder="MC-123456" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="yearsExperience" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">CDL-A Experience (min 2 years) *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary border-border h-8 sm:h-10">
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

          <p className="text-[10px] sm:text-xs text-muted-foreground">
            1099 position — business corporation required. $2,500 escrow applies.
          </p>

          <Button type="submit" variant="hero" size="lg" className="w-full py-4 sm:py-6 text-sm sm:text-base mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Get Started Today"}
            {!isSubmitting && <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default OwnerOperatorForm;
