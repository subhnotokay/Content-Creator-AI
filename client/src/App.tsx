import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Public Pages
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import RequestBlood from "./pages/RequestBlood";
import FAQ from "./pages/FAQ";

// Admin Pages
import AdminLogin from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import DonorApprovals from "./pages/admin/DonorApprovals";
import RequestApprovals from "./pages/admin/RequestApprovals";
import AboutEditor from "./pages/admin/AboutEditor";

function Router() {
  return (
    <Switch>
      {/* Public Routes */}
      <Route path="/" component={Home} />
      <Route path="/donate" component={Donate} />
      <Route path="/request" component={RequestBlood} />
      <Route path="/faq" component={FAQ} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={Dashboard} />
      <Route path="/admin/donors" component={DonorApprovals} />
      <Route path="/admin/requests" component={RequestApprovals} />
      <Route path="/admin/about" component={AboutEditor} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
