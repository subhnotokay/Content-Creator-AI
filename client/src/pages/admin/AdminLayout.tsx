import { useAuth, useLogout } from "@/hooks/use-auth";
import { useLocation, Link } from "wouter";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { LayoutDashboard, Users, Activity, FileText, LogOut, Loader2 } from "lucide-react";
import { ReactNode, useEffect } from "react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const { data: user, isLoading } = useAuth();
  const { mutate: logout } = useLogout();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/admin/login");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const navItems = [
    { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
    { title: "Donor Approvals", url: "/admin/donors", icon: Users },
    { title: "Request Approvals", url: "/admin/requests", icon: Activity },
    { title: "About Content", url: "/admin/about", icon: FileText },
  ];

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <Sidebar className="border-r border-border">
          <SidebarContent>
            <div className="p-6 border-b border-sidebar-border">
              <h2 className="font-display font-bold text-xl text-sidebar-primary">LifeSource Admin</h2>
            </div>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={location === item.url} className="py-5">
                        <Link href={item.url} className="flex items-center gap-3">
                          <item.icon className="h-5 w-5" />
                          <span className="font-medium text-base">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                  <SidebarMenuItem className="mt-8 border-t pt-4">
                    <SidebarMenuButton onClick={() => logout()} className="text-destructive hover:text-destructive py-5">
                      <LogOut className="h-5 w-5" />
                      <span className="font-medium text-base">Sign Out</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <header className="h-16 flex items-center px-4 border-b bg-card shrink-0">
            <SidebarTrigger />
            <div className="ml-auto font-medium text-sm text-muted-foreground flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold uppercase">
                {user.username.charAt(0)}
              </div>
              {user.username}
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6 bg-secondary/20">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
