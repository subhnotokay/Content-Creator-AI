import { AdminLayout } from "./AdminLayout";
import { useDonors } from "@/hooks/use-donors";
import { useRequests } from "@/hooks/use-requests";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Activity, CheckCircle, Clock } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";

export default function Dashboard() {
  const { data: donors = [] } = useDonors();
  const { data: requests = [] } = useRequests();

  const totalDonors = donors.length;
  const pendingDonors = donors.filter(d => !d.approved).length;
  
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(r => !r.approved).length;

  const stats = [
    { title: "Total Donors", value: totalDonors, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Pending Donors", value: pendingDonors, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
    { title: "Total Requests", value: totalRequests, icon: Activity, color: "text-primary", bg: "bg-primary/10" },
    { title: "Pending Requests", value: pendingRequests, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
  ];

  return (
    <AdminLayout>
      <PageTransition>
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-2">Manage and monitor blood donation activities.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <Card key={i} className="border-border shadow-sm">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${stat.bg}`}>
                  <stat.icon className={`h-7 w-7 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader className="border-b">
              <CardTitle>Recent Donors</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {donors.slice(0, 5).map(donor => (
                  <div key={donor.id} className="p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                    <div>
                      <p className="font-semibold">{donor.name}</p>
                      <p className="text-sm text-muted-foreground">{donor.bloodType} • {donor.city}</p>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${donor.approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {donor.approved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                ))}
                {donors.length === 0 && <div className="p-8 text-center text-muted-foreground">No donors found</div>}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="border-b">
              <CardTitle>Recent Requests</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {requests.slice(0, 5).map(req => (
                  <div key={req.id} className="p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                    <div>
                      <p className="font-semibold">{req.hospitalName}</p>
                      <p className="text-sm text-muted-foreground">Patient: {req.patientName} • {req.bloodType} ({req.unitsNeeded} units)</p>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${req.approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {req.approved ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                ))}
                {requests.length === 0 && <div className="p-8 text-center text-muted-foreground">No requests found</div>}
              </div>
            </CardContent>
          </Card>
        </div>
      </PageTransition>
    </AdminLayout>
  );
}
