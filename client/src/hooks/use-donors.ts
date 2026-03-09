import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type DonorInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useDonors() {
  return useQuery({
    queryKey: [api.donors.list.path],
    queryFn: async () => {
      const res = await fetch(api.donors.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch donors");
      return api.donors.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDonor() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: DonorInput) => {
      const res = await fetch(api.donors.create.path, {
        method: api.donors.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to register as donor");
      return api.donors.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.donors.list.path] });
      toast({ title: "Registration Successful", description: "Thank you for volunteering to donate blood." });
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });
}

export function useUpdateDonor() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<DonorInput> & { approved?: boolean }) => {
      const url = buildUrl(api.donors.update.path, { id });
      const res = await fetch(url, {
        method: api.donors.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update donor");
      return api.donors.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.donors.list.path] });
      toast({ title: "Updated", description: "Donor record has been updated." });
    },
  });
}

export function useDeleteDonor() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.donors.delete.path, { id });
      const res = await fetch(url, {
        method: api.donors.delete.method,
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to delete donor");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.donors.list.path] });
      toast({ title: "Deleted", description: "Donor has been removed." });
    },
  });
}
