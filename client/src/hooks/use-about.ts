import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type AboutResponse } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

export function useAbout() {
  return useQuery({
    queryKey: [api.about.get.path],
    queryFn: async () => {
      const res = await fetch(api.about.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch about data");
      return api.about.get.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateAbout() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (updates: Partial<AboutResponse>) => {
      const res = await fetch(api.about.update.path, {
        method: api.about.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update about data");
      return api.about.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.about.get.path] });
      toast({ title: "Updated successfully", description: "The about information has been updated." });
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Update failed", description: error.message });
    }
  });
}
