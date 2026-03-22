import api from './axios';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  time_limit_ms: number;
  memory_limit_kb: number;
  is_active: boolean;
  sample_test_cases: TestCase[];
}

export interface TestCase {
  id: string;
  input: string;
  expected_output: string;
  is_example: boolean;
  order: number;
}

export interface SubmissionResult {
  test_case_id: string;
  status: string;
  time: number | null;
  memory: number | null;
  is_sample: boolean;
  actual_output?: string;
}

export interface Submission {
  id: string;
  problem_id: string;
  language_id: number;
  source_code: string;
  status: string;
  passed: number;
  total: number;
  results: SubmissionResult[];
  inserted_at: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface RunResult {
  status: string;
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  time_ms: number | null;
  memory_kb: number | null;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const authApi = {
  register: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { email, password }).then(r => r.data),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then(r => r.data),
};

// ─── Problems ─────────────────────────────────────────────────────────────────

export const problemsApi = {
  list: () =>
    api.get<{ data: Problem[] }>('/problems').then(r => r.data.data),

  get: (id: string) =>
    api.get<{ data: Problem }>(`/problems/${id}`).then(r => r.data.data),

  create: (data: Partial<Problem>) =>
    api.post<{ data: Problem }>('/problems', { problem: data }).then(r => r.data.data),

  update: (id: string, data: Partial<Problem>) =>
    api.put<{ data: Problem }>(`/problems/${id}`, { problem: data }).then(r => r.data.data),

  remove: (id: string) =>
    api.delete(`/problems/${id}`),
};

// ─── Test Cases ───────────────────────────────────────────────────────────────

export const testCasesApi = {
  create: (problemId: string, data: Partial<TestCase>) =>
    api.post<{ data: TestCase }>(`/problems/${problemId}/test_cases`, { test_case: data })
      .then(r => r.data.data),

  remove: (id: string) =>
    api.delete(`/admin/test_cases/${id}`),
};

// ─── Run ──────────────────────────────────────────────────────────────────────

export const runApi = {
  run: (sourceCode: string, languageId: number, stdin: string) =>
    api.post<{ data: RunResult }>('/run', {
      run: { source_code: sourceCode, language_id: languageId, stdin },
    }).then(r => r.data.data),
};

// ─── Submissions ──────────────────────────────────────────────────────────────

export const submissionsApi = {
  submit: (problemId: string, languageId: number, sourceCode: string) =>
    api.post<{ data: Submission }>('/submissions', {
      submission: { problem_id: problemId, language_id: languageId, source_code: sourceCode },
    }).then(r => r.data.data),

  get: (id: string) =>
    api.get<{ data: Submission }>(`/submissions/${id}`).then(r => r.data.data),

  listByProblem: (problemId: string) =>
    api.get<{ data: Submission[] }>(`/problems/${problemId}/submissions`).then(r => r.data.data),
};