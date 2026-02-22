import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Student, AttendanceRecord } from '../backend';

export function useAddStudent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      name,
      mobileNumber,
      rollNumber,
      personalDetails,
      studentClass,
      branch,
    }: {
      name: string;
      mobileNumber: string;
      rollNumber: string;
      personalDetails: string;
      studentClass: string;
      branch: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addStudent(name, mobileNumber, rollNumber, personalDetails, studentClass, branch);
      return { rollNumber };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      queryClient.invalidateQueries({ queryKey: ['student', data.rollNumber] });
    },
  });
}

export function useGetStudent(rollNumber: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Student | null>({
    queryKey: ['student', rollNumber],
    queryFn: async () => {
      if (!actor || !rollNumber) return null;
      try {
        return await actor.getStudent(rollNumber);
      } catch (error) {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!rollNumber,
  });
}

export function useRecordAttendance() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      rollNumber,
      date,
      status,
    }: {
      rollNumber: string;
      date: string;
      status: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.recordAttendance(rollNumber, date, status);
      return { rollNumber };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['attendance', data.rollNumber] });
    },
  });
}

export function useGetAttendanceRecords(rollNumber: string) {
  const { actor, isFetching } = useActor();

  return useQuery<AttendanceRecord[]>({
    queryKey: ['attendance', rollNumber],
    queryFn: async () => {
      if (!actor || !rollNumber) return [];
      try {
        return await actor.getAttendanceRecords(rollNumber);
      } catch (error) {
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!rollNumber,
  });
}
