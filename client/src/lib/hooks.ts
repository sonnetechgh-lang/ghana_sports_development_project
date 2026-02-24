import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";

// ============================================
// Sports
// ============================================

export function useSports(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["sports", params],
    queryFn: async () => {
      const { data } = await api.get("/sports", { params });
      return data.data || data;
    },
  });
}

export function useSport(id: string) {
  return useQuery({
    queryKey: ["sport", id],
    queryFn: async () => {
      const { data } = await api.get(`/sports/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

// ============================================
// Athletes
// ============================================

export function useAthletes(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["athletes", params],
    queryFn: async () => {
      const { data } = await api.get("/athletes", { params });
      return data.data || data;
    },
  });
}

export function useAthlete(id: string) {
  return useQuery({
    queryKey: ["athlete", id],
    queryFn: async () => {
      const { data } = await api.get(`/athletes/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateAthlete() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/athletes", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["athletes"] }),
  });
}

export function useUpdateAthlete() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/athletes/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["athletes"] }),
  });
}

export function useDeleteAthlete() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/athletes/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["athletes"] }),
  });
}

// ============================================
// Facilities
// ============================================

export function useFacilities(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["facilities", params],
    queryFn: async () => {
      const { data } = await api.get("/facilities", { params });
      return data.data || data;
    },
  });
}

export function useFacility(id: string) {
  return useQuery({
    queryKey: ["facility", id],
    queryFn: async () => {
      const { data } = await api.get(`/facilities/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useNearbyFacilities(lat: number, lng: number, radiusKm = 10) {
  return useQuery({
    queryKey: ["facilities", "nearby", lat, lng, radiusKm],
    queryFn: async () => {
      const { data } = await api.get("/facilities/nearby", {
        params: { lat, lng, radiusKm },
      });
      return data.data || data;
    },
    enabled: !!lat && !!lng,
  });
}

export function useCreateFacility() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/facilities", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

export function useUpdateFacility() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/facilities/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

export function useDeleteFacility() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/facilities/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["facilities"] }),
  });
}

// ============================================
// Competitions
// ============================================

export function useCompetitions(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["competitions", params],
    queryFn: async () => {
      const { data } = await api.get("/competitions", { params });
      return data.data || data;
    },
  });
}

export function useCompetition(id: string) {
  return useQuery({
    queryKey: ["competition", id],
    queryFn: async () => {
      const { data } = await api.get(`/competitions/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateCompetition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/competitions", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["competitions"] }),
  });
}

export function useUpdateCompetition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/competitions/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["competitions"] }),
  });
}

export function useDeleteCompetition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/competitions/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["competitions"] }),
  });
}

// ============================================
// Coaches
// ============================================

export function useCoaches(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["coaches", params],
    queryFn: async () => {
      const { data } = await api.get("/coaches", { params });
      return data.data || data;
    },
  });
}

export function useCoach(id: string) {
  return useQuery({
    queryKey: ["coach", id],
    queryFn: async () => {
      const { data } = await api.get(`/coaches/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateCoach() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/coaches", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coaches"] }),
  });
}

export function useUpdateCoach() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/coaches/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coaches"] }),
  });
}

export function useDeleteCoach() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/coaches/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["coaches"] }),
  });
}

// ============================================
// Schools
// ============================================

export function useSchools(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["schools", params],
    queryFn: async () => {
      const { data } = await api.get("/schools", { params });
      return data.data || data;
    },
  });
}

export function useSchool(id: string) {
  return useQuery({
    queryKey: ["school", id],
    queryFn: async () => {
      const { data } = await api.get(`/schools/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateSchool() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/schools", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["schools"] }),
  });
}

export function useUpdateSchool() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/schools/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["schools"] }),
  });
}

export function useDeleteSchool() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/schools/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["schools"] }),
  });
}

// ============================================
// Academies
// ============================================

export function useAcademies(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["academies", params],
    queryFn: async () => {
      const { data } = await api.get("/academies", { params });
      return data.data || data;
    },
  });
}

export function useAcademy(id: string) {
  return useQuery({
    queryKey: ["academy", id],
    queryFn: async () => {
      const { data } = await api.get(`/academies/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateAcademy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/academies", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["academies"] }),
  });
}

export function useUpdateAcademy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/academies/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["academies"] }),
  });
}

export function useDeleteAcademy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/academies/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["academies"] }),
  });
}

// ============================================
// Teams
// ============================================

export function useTeams(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["teams", params],
    queryFn: async () => {
      const { data } = await api.get("/teams", { params });
      return data.data || data;
    },
  });
}

export function useTeam(id: string) {
  return useQuery({
    queryKey: ["team", id],
    queryFn: async () => {
      const { data } = await api.get(`/teams/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateTeam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/teams", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teams"] }),
  });
}

export function useUpdateTeam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/teams/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teams"] }),
  });
}

export function useDeleteTeam() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/teams/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teams"] }),
  });
}

export function useAddTeamMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ teamId, athleteId }: { teamId: string; athleteId: string }) => {
      const { data } = await api.post(`/teams/${teamId}/members`, { athleteId });
      return data.data || data;
    },
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["team", variables.teamId] });
      qc.invalidateQueries({ queryKey: ["teams"] });
    },
  });
}

export function useRemoveTeamMember() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ teamId, athleteId }: { teamId: string; athleteId: string }) => {
      await api.delete(`/teams/${teamId}/members/${athleteId}`);
    },
    onSuccess: (_, variables) => {
      qc.invalidateQueries({ queryKey: ["team", variables.teamId] });
      qc.invalidateQueries({ queryKey: ["teams"] });
    },
  });
}

// ============================================
// Performance Records
// ============================================

export function usePerformanceRecords(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["performance-records", params],
    queryFn: async () => {
      const { data } = await api.get("/performance-records", { params });
      return data.data || data;
    },
  });
}

export function useCreatePerformanceRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/performance-records", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["performance-records"] }),
  });
}

export function useDeletePerformanceRecord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/performance-records/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["performance-records"] }),
  });
}

// ============================================
// Sponsorships
// ============================================

export function useSponsorships(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["sponsorships", params],
    queryFn: async () => {
      const { data } = await api.get("/sponsorships", { params });
      return data.data || data;
    },
  });
}

export function useSponsorship(id: string) {
  return useQuery({
    queryKey: ["sponsorship", id],
    queryFn: async () => {
      const { data } = await api.get(`/sponsorships/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateSponsorship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/sponsorships", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sponsorships"] }),
  });
}

export function useUpdateSponsorship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/sponsorships/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sponsorships"] }),
  });
}

export function useDeleteSponsorship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/sponsorships/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sponsorships"] }),
  });
}

// ============================================
// Media Assets
// ============================================

export function useMediaAssets(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["media-assets", params],
    queryFn: async () => {
      const { data } = await api.get("/media-assets", { params });
      return data.data || data;
    },
  });
}

export function useUploadMediaAsset() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const { data } = await api.post("/media-assets/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["media-assets"] }),
  });
}

export function useDeleteMediaAsset() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/media-assets/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["media-assets"] }),
  });
}

// ============================================
// Users (System Admin Only)
// ============================================

export function useUsers(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ["users", params],
    queryFn: async () => {
      const { data } = await api.get("/users", { params });
      return data.data || data;
    },
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const { data } = await api.get(`/users/${id}`);
      return data.data || data;
    },
    enabled: !!id,
  });
}

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (body: Record<string, unknown>) => {
      const { data } = await api.post("/users", body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...body }: Record<string, unknown> & { id: string }) => {
      const { data } = await api.patch(`/users/${id}`, body);
      return data.data || data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/users/${id}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  });
}
