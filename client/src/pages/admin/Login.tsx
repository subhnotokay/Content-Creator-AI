import { PageTransition } from "@/components/PageTransition";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertAdminSchema } from "@shared/schema";
import { z } from "zod";
import { useLogin, useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";

type FormValues = z.infer<typeof insertAdminSchema>;

export default function AdminLogin() {
  const { data: user, isLoading } = useAuth();
  const [, setLocation] = useLocation();
  const { mutate: login, isPending } = useLogin();

  const form = useForm<FormValues>({
    resolver: zodResolver(insertAdminSchema),
    defaultValues: { username: "", password: "" },
  });

  useEffect(() => {
    if (!isLoading && user) {
      setLocation("/admin");
    }
  }, [user, isLoading, setLocation]);

  const onSubmit = (data: FormValues) => {
    login(data);
  };

  if (isLoading || user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <PageTransition className="w-full max-w-md">
        <Card className="border-border shadow-2xl shadow-black/5">
          <CardHeader className="text-center pb-8 border-b bg-background">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl font-display">Admin Portal</CardTitle>
            <CardDescription>Sign in to manage the system</CardDescription>
          </CardHeader>
          <CardContent className="pt-8 bg-card">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" placeholder="admin" {...form.register("username")} className="h-12" />
                {form.formState.errors.username && <p className="text-sm text-destructive">{form.formState.errors.username.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" {...form.register("password")} className="h-12" />
                {form.formState.errors.password && <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>}
              </div>

              <Button type="submit" disabled={isPending} className="w-full h-12 text-base">
                {isPending ? "Authenticating..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </PageTransition>
    </div>
  );
}
