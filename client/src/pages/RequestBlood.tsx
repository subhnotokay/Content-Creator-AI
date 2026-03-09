import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertRequestSchema } from "@shared/schema";
import { useCreateRequest } from "@/hooks/use-requests";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";

const formSchema = insertRequestSchema.extend({
  unitsNeeded: z.coerce.number().min(1, "At least 1 unit is required").max(50, "Max 50 units allowed"),
});

type FormValues = z.infer<typeof formSchema>;

export default function RequestBlood() {
  const { mutate: createRequest, isPending } = useCreateRequest();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { patientName: "", hospitalName: "", bloodType: "", unitsNeeded: 1, contactNumber: "", notes: "" },
  });

  const onSubmit = (data: FormValues) => {
    createRequest(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-12 md:py-20">
        <PageTransition className="container mx-auto px-4 max-w-2xl">
          <Card className="border-border shadow-xl shadow-black/5">
            <CardHeader className="text-center pb-8 border-b bg-secondary/30">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl font-display">Request Blood</CardTitle>
              <CardDescription className="text-base mt-2">
                Submit an urgent request for blood. We will match your request with our verified donors.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input id="patientName" placeholder="Jane Doe" {...form.register("patientName")} className="h-12" />
                  {form.formState.errors.patientName && <p className="text-sm text-destructive">{form.formState.errors.patientName.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">Hospital Name</Label>
                    <Input id="hospitalName" placeholder="City General Hospital" {...form.register("hospitalName")} className="h-12" />
                    {form.formState.errors.hospitalName && <p className="text-sm text-destructive">{form.formState.errors.hospitalName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactNumber">Contact Number</Label>
                    <Input id="contactNumber" placeholder="+1 (555) 000-0000" {...form.register("contactNumber")} className="h-12" />
                    {form.formState.errors.contactNumber && <p className="text-sm text-destructive">{form.formState.errors.contactNumber.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Required Blood Type</Label>
                    <Select onValueChange={(v) => form.setValue("bloodType", v)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.bloodType && <p className="text-sm text-destructive">{form.formState.errors.bloodType.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unitsNeeded">Units Needed</Label>
                    <Input id="unitsNeeded" type="number" {...form.register("unitsNeeded")} className="h-12" />
                    {form.formState.errors.unitsNeeded && <p className="text-sm text-destructive">{form.formState.errors.unitsNeeded.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Urgency, Doctor's name, etc.)</Label>
                  <Textarea id="notes" placeholder="Please specify any urgent requirements..." {...form.register("notes")} className="min-h-[100px] resize-none" />
                </div>

                <Button 
                  type="submit" 
                  disabled={isPending} 
                  className="w-full h-14 text-lg bg-primary hover:bg-primary/90 mt-4 rounded-xl shadow-lg shadow-primary/20"
                >
                  {isPending ? "Submitting..." : "Submit Request"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}
