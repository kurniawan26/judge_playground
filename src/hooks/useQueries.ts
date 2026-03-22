import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { problemsApi, runApi, submissionsApi, testCasesApi, type Problem, type TestCase } from '../api';

// ─── Problems ─────────────────────────────────────────────────────────────────

export const useProblems = () =>
  useQuery({ queryKey: ['problems'], queryFn: problemsApi.list });

export const useProblem = (id: string) =>
  useQuery({ queryKey: ['problems', id], queryFn: () => problemsApi.get(id), enabled: !!id });

export const useCreateProblem = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Problem>) => problemsApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['problems'] }),
  });
};

export const useUpdateProblem = (id: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Problem>) => problemsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['problems'] });
      qc.invalidateQueries({ queryKey: ['problems', id] });
    },
  });
};

export const useDeleteProblem = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => problemsApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['problems'] }),
  });
};

// ─── Test Cases ───────────────────────────────────────────────────────────────

export const useCreateTestCase = (problemId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<TestCase>) => testCasesApi.create(problemId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['problems', problemId] }),
  });
};

export const useDeleteTestCase = (problemId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => testCasesApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['problems', problemId] }),
  });
};

// ─── Run ──────────────────────────────────────────────────────────────────────

export const useRun = () =>
  useMutation({
    mutationFn: ({ sourceCode, languageId, stdin }: {
      sourceCode: string; languageId: number; stdin: string;
    }) => runApi.run(sourceCode, languageId, stdin),
  });

// ─── Submissions ──────────────────────────────────────────────────────────────

export const useSubmit = () =>
  useMutation({
    mutationFn: ({ problemId, languageId, sourceCode }: {
      problemId: string; languageId: number; sourceCode: string;
    }) => submissionsApi.submit(problemId, languageId, sourceCode),
  });

export const useSubmission = (id: string) =>
  useQuery({
    queryKey: ['submissions', id],
    queryFn: () => submissionsApi.get(id),
    enabled: !!id,
  });

export const useSubmissionsByProblem = (problemId: string) =>
  useQuery({
    queryKey: ['submissions', 'problem', problemId],
    queryFn: () => submissionsApi.listByProblem(problemId),
    enabled: !!problemId,
  });