import { AdminLayout } from "./AdminLayout";
import { useDonors, useUpdateDonor, useDeleteDonor } from "@/hooks/use-donors";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Trash2 } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function DonorApprovals() {
  const { data: donors = [], isLoading } = useDonors();
  const { mutate: updateDonor } = useUpdateDonor();
  const { mutate: deleteDonor } = useDeleteDonor();

  return (
    <AdminLayout>
      <PageTransition>
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground">Donor Approvals</h1>
          <p className="text-muted-foreground mt-2">Manage and approve volunteer blood donors.</p>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-secondary/50">
                <TableRow>
                  <TableHead className="font-semibold">Name</TableHead>
                  <TableHead className="font-semibold">Age/Sex</TableHead>
                  <TableHead className="font-semibold">Blood Type</TableHead>
                  <TableHead className="font-semibold">Contact & Location</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="text-right font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {donors.map((donor) => (
                  <TableRow key={donor.id} className="hover:bg-secondary/20">
                    <TableCell className="font-medium">{donor.name}</TableCell>
                    <TableCell>{donor.age} / {donor.sex}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center px-2 py-1 rounded bg-primary/10 text-primary font-bold text-xs">
                        {donor.bloodType}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{donor.phone}</div>
                        <div className="text-muted-foreground">{donor.city}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${donor.approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {donor.approved ? 'Approved' : 'Pending'}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {!donor.approved ? (
                          <Button size="sm" variant="outline" className="border-green-200 bg-green-50 hover:bg-green-100 text-green-700 hover:text-green-800" onClick={() => updateDonor({ id: donor.id, approved: true })}>
                            <Check className="h-4 w-4 mr-1" /> Approve
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline" className="border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700 hover:text-amber-800" onClick={() => updateDonor({ id: donor.id, approved: false })}>
                            <X className="h-4 w-4 mr-1" /> Revoke
                          </Button>
                        )}

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive hover:text-white border-0">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will permanently delete the donor record for {donor.name}. This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => deleteDonor(donor.id)}>
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {!isLoading && donors.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                      No donors found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </PageTransition>
    </AdminLayout>
  );
}
