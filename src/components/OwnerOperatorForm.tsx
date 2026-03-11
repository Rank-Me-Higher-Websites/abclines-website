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
  equipmentType: z.string().min(1, "Select equipment type"),
  yearsExperience: z.string().min(1, "Select experience level"),
});

type OwnerOperatorFormData = z.infer<typeof ownerOperatorSchema>;

const OwnerOperatorForm = () => {
  const form = useForm<OwnerOperatorFormData>({
    resolver: zodResolver(ownerOperatorSchema),
    defaultValues: { name: "", phone: "", mcNumber: "", equipmentType: "", yearsExperience: "" },
  });

  const onSubmit = (data: OwnerOperatorFormData) => {
    void data;
    toast.success("Application submitted! We'll contact you within 24 hours.", {
      description: "Check your phone for a call from our recruiting team.",
    });
    form.reset();
  };

  return (
    <div className="bg-card-gradient border border-border rounded-2xl p-5 sm:p-8">
      <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">Start Driving With Us</h3>
      <p className="text-muted-foreground text-xs sm:text-sm mb-4 sm:mb-6">Fill out this quick form — we'll call you within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3 sm:space-y-4">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Full Name *</FormLabel>
              <FormControl><Input placeholder="John Smith" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="phone" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Phone Number *</FormLabel>
              <FormControl><Input placeholder="(555) 123-4567" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="mcNumber" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">MC# (if applicable)</FormLabel>
              <FormControl><Input placeholder="MC-123456" {...field} className="bg-secondary border-border" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="equipmentType" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Equipment Type *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select equipment" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="dry-van">Dry Van</SelectItem>
                  <SelectItem value="reefer">Reefer</SelectItem>
                  <SelectItem value="flatbed">Flatbed</SelectItem>
                  <SelectItem value="step-deck">Step Deck</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={form.control} name="yearsExperience" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Years of Experience *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-secondary border-border">
                    <SelectValue placeholder="Select experience" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="1-2">1–2 years</SelectItem>
                  <SelectItem value="3-5">3–5 years</SelectItem>
                  <SelectItem value="5-10">5–10 years</SelectItem>
                  <SelectItem value="10+">10+ years</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <Button type="submit" variant="hero" size="lg" className="w-full py-5 sm:py-6 text-sm sm:text-base mt-2">
            Get Started Today
            <ArrowRight className="w-5 h-5 ml-1" />
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default OwnerOperatorForm;
