import { PageTransition } from "@/components/PageTransition";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertDonorSchema } from "@shared/schema";
import { useCreateDonor } from "@/hooks/use-donors";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart } from "lucide-react";

const formSchema = insertDonorSchema.extend({
  age: z.coerce.number().min(18, "Must be at least 18 years old").max(65, "Must be under 65 years old"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Donate() {
  const { mutate: createDonor, isPending } = useCreateDonor();
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", age: 18, sex: "", bloodType: "", city: "", phone: "" },
  });

  const onSubmit = (data: FormValues) => {
    createDonor(data, {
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
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="text-3xl font-display">Become a Donor</CardTitle>
              <CardDescription className="text-base mt-2">
                Register yourself as a blood donor. Your contribution can save up to 3 lives.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" {...form.register("name")} className="h-12" />
                    {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" placeholder="25" {...form.register("age")} className="h-12" />
                    {form.formState.errors.age && <p className="text-sm text-destructive">{form.formState.errors.age.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sex">Sex</Label>
                    <Select onValueChange={(v) => form.setValue("sex", v)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select sex" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.sex && <p className="text-sm text-destructive">{form.formState.errors.sex.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type</Label>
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
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="New York" {...form.register("city")} className="h-12" />
                    {form.formState.errors.city && <p className="text-sm text-destructive">{form.formState.errors.city.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+1 (555) 000-0000" {...form.register("phone")} className="h-12" />
                    {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  disabled={isPending} 
                  className="w-full h-14 text-lg bg-primary hover:bg-primary/90 mt-4 rounded-xl shadow-lg shadow-primary/20"
                >
                  {isPending ? "Submitting..." : "Register as Donor"}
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
