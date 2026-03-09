import { AdminLayout } from "./AdminLayout";
import { useAbout, useUpdateAbout } from "@/hooks/use-about";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { insertAboutSchema } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageTransition } from "@/components/PageTransition";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

type FormValues = z.infer<typeof insertAboutSchema>;

export default function AboutEditor() {
  const { data: about, isLoading } = useAbout();
  const { mutate: updateAbout, isPending } = useUpdateAbout();

  const form = useForm<FormValues>({
    resolver: zodResolver(insertAboutSchema),
    defaultValues: { title: "", description: "", contactEmail: "", contactPhone: "" },
  });

  useEffect(() => {
    if (about) {
      form.reset({
        title: about.title,
        description: about.description,
        contactEmail: about.contactEmail,
        contactPhone: about.contactPhone,
      });
    }
  }, [about, form]);

  const onSubmit = (data: FormValues) => {
    updateAbout(data);
  };

  return (
    <AdminLayout>
      <PageTransition>
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">Edit About Section</h1>
          <p className="text-muted-foreground mt-2">Manage the platform's public information.</p>
        </div>

        {isLoading ? (
          <div className="h-64 flex items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle>Content Editor</CardTitle>
              <CardDescription>Changes will be reflected immediately on the public website.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Platform Title / Headline</Label>
                  <Input id="title" {...form.register("title")} className="h-12" />
                  {form.formState.errors.title && <p className="text-sm text-destructive">{form.formState.errors.title.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Main Description</Label>
                  <Textarea id="description" {...form.register("description")} className="min-h-[200px] resize-y" />
                  {form.formState.errors.description && <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Support Email</Label>
                    <Input id="contactEmail" type="email" {...form.register("contactEmail")} className="h-12" />
                    {form.formState.errors.contactEmail && <p className="text-sm text-destructive">{form.formState.errors.contactEmail.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Support Phone</Label>
                    <Input id="contactPhone" {...form.register("contactPhone")} className="h-12" />
                    {form.formState.errors.contactPhone && <p className="text-sm text-destructive">{form.formState.errors.contactPhone.message}</p>}
                  </div>
                </div>

                <Button type="submit" disabled={isPending} className="w-full h-12 text-base shadow-md">
                  {isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </PageTransition>
    </AdminLayout>
  );
}
