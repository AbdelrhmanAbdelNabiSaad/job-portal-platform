import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../data/mockData";

export function useJobs() {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: api.getJobs,
    staleTime: 1000 * 60 * 5,
  });
}

export function useJob(id) {
  return useQuery({
    queryKey: ["job", id],
    queryFn: () => api.getJob(id),
    enabled: !!id,
  });
}

export function useCreateJob() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: api.createJob,
    onSuccess: (newJob) => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export function useApplyJob() {
  return useMutation({
    mutationFn: ({ jobId, userId }) => api.applyJob(jobId, userId),
    onSuccess: (data) => {
      const stored = JSON.parse(localStorage.getItem("applied_jobs") || "[]");
      const update = [...new Set([...stored, data.jobId])];
      localStorage.setItem("applied_jobs", JSON.stringify(update));
    },
  });
}
