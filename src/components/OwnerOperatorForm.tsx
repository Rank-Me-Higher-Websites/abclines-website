import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { ArrowRight } from "lucide-react";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Name is required").max(100),
  phone: z.string().trim().min(10, "Valid phone required").max(20)
    .regex(/^[\d\s\-\(\)\+]+$/, "Invalid phone format"),
  email: z.string().trim().email("Valid email required").max(255),
  message: z.string().trim().max(500).optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const OwnerOperatorForm = () => {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", phone: "", email: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("https://cdlagency.app.n8n.cloud/webhook/ddb45851-7e14-4f78-86dc-1d6f6a56bc40", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "Owner Operator - Get Started Today",
          fullName: data.fullName,
          phone: data.phone,
          email: data.email,
          message: data.message || "",
        }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      toast.success("We'll be in touch within 24 hours!", {
        description: "Our team will reach out to discuss your needs.",
      });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const isSubmitting = form.formState.isSubmitting;

  return (
    <div className="bg-card-gradient border border-border rounded-xl sm:rounded-2xl p-4 sm:p-8">
      <h3 className="text-base sm:text-xl font-bold text-foreground mb-1 sm:mb-2">Get Started Today</h3>
      <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-6">We'll get back to you within 24 hours.</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2.5 sm:space-y-4">
          <FormField control={form.control} name="fullName" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">Full Name *</FormLabel>
              <FormControl><Input placeholder="John Smith" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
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
                <FormControl><Input placeholder="john@email.com" type="email" {...field} className="bg-secondary border-border h-8 sm:h-10" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>

          <FormField control={form.control} name="message" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs sm:text-sm">How can we help?</FormLabel>
              <FormControl>
                <Textarea placeholder="Looking for driving opportunities..." {...field} className="bg-secondary border-border resize-none text-sm" rows={2} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <Button type="submit" variant="hero" size="lg" className="w-full py-4 sm:py-6 text-sm sm:text-base mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Contact Us"}
            {!isSubmitting && <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5 ml-1" />}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default OwnerOperatorForm;
