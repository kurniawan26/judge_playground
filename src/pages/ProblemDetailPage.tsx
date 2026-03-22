import { useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useProblem, useRun, useSubmit } from '../hooks/useQueries';
import CodeEditor from '../components/CodeEditor';
import { DifficultyBadge, Button, Select, Spinner, PageLoader, Badge } from '../components/ui';
import { useAuthStore } from '../stores/authStore';
import type { RunResult, Submission } from '../api';

// ─── Layout ────────────────────────────────────────────────────────────────────

const Layout = styled.div`
  display: flex;
  height: calc(100vh - 56px);
  overflow: hidden;
  background: ${p => p.theme.bg.primary};
`;

const LeftPanel = styled.div`
  width: 44%;
  min-width: 300px;
  border-right: 1px solid ${p => p.theme.border.default};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${p => p.theme.surface.default};
`;

const RightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${p => p.theme.bg.secondary};
`;

// ─── Left Panel ────────────────────────────────────────────────────────────────

const PanelHeader = styled.div`
  padding: 16px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  flex-shrink: 0;
`;

const ProblemTitle = styled.h1`
  font-size: 18px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 10px;
  font-family: ${p => p.theme.font.display};
  line-height: 1.3;
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const LimitInfo = styled.span`
  font-size: 11px;
  color: ${p => p.theme.text.muted};
  background: ${p => p.theme.bg.tertiary};
  padding: 3px 8px;
  border-radius: 6px;
`;

const ScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
`;

const Description = styled.div`
  font-size: 14px;
  line-height: 1.85;
  color: ${p => p.theme.text.primary};
  white-space: pre-wrap;
  word-break: break-word;
`;

const SectionTitle = styled.h3`
  font-size: 11px;
  font-weight: 700;
  color: ${p => p.theme.text.muted};
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin: 28px 0 12px;
`;

const TestCaseCard = styled.div`
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 8px;
  padding: 14px;
  margin-bottom: 10px;
`;

const IOLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${p => p.theme.text.muted};
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin-bottom: 5px;
`;

const IOValue = styled.pre`
  font-family: ${p => p.theme.font.mono};
  font-size: 12.5px;
  color: ${p => p.theme.text.primary};
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.5;
`;

// ─── Right Panel ───────────────────────────────────────────────────────────────

const EditorToolbar = styled.div`
  padding: 10px 16px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  background: ${p => p.theme.surface.default};
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
`;

const Spacer = styled.div`flex: 1;`;

const EditorArea = styled.div`
  flex: 1;
  overflow: hidden;
  min-height: 0;
`;

const ResultHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
`;

const ResultTitle = styled.span<{ $ok: boolean }>`
  font-size: 15px;
  font-weight: 700;
  color: ${p => p.$ok ? p.theme.accent.success : p.theme.accent.danger};
`;

const ResultGrid = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;

const TestResult = styled.div<{ $ok: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  background: ${p => p.$ok ? p.theme.accent.successBg : p.theme.accent.dangerBg};
  color: ${p => p.$ok ? p.theme.accent.success : p.theme.accent.danger};
  border: 1px solid ${p => p.$ok ? p.theme.accent.success + '40' : p.theme.accent.danger + '40'};
`;

const LoginPrompt = styled.div`
  padding: 10px 16px;
  background: ${p => p.theme.accent.infoBg};
  border-top: 1px solid ${p => p.theme.border.default};
  font-size: 13px;
  color: ${p => p.theme.accent.info};
  text-align: center;
  flex-shrink: 0;

  span {
    color: ${p => p.theme.accent.primary};
    cursor: pointer;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`;

const ErrorState = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${p => p.theme.text.muted};
  font-size: 14px;
`;

// ─── Bottom Panel (Run / Submit result) ────────────────────────────────────────

const BottomPanel = styled.div`
  height: 220px;
  border-top: 1px solid ${p => p.theme.border.default};
  background: ${p => p.theme.surface.default};
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
`;

const BottomTabs = styled.div`
  display: flex;
  border-bottom: 1px solid ${p => p.theme.border.default};
  flex-shrink: 0;
  background: ${p => p.theme.bg.tertiary};
`;

const BottomTab = styled.button<{ $active: boolean }>`
  padding: 7px 16px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  background: none;
  cursor: pointer;
  color: ${p => p.$active ? p.theme.accent.primary : p.theme.text.muted};
  border-bottom: 2px solid ${p => p.$active ? p.theme.accent.primary : 'transparent'};
  transition: all 0.15s;
  &:hover { color: ${p => p.theme.text.primary}; }
`;

const BottomContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
`;

const CustomInput = styled.textarea`
  width: 100%;
  height: 100%;
  background: transparent;
  border: none;
  outline: none;
  resize: none;
  font-family: ${p => p.theme.font.mono};
  font-size: 12.5px;
  color: ${p => p.theme.text.primary};
  line-height: 1.6;
  &::placeholder { color: ${p => p.theme.text.muted}; }
`;

const OutputBlock = styled.pre`
  font-family: ${p => p.theme.font.mono};
  font-size: 12.5px;
  color: ${p => p.theme.text.primary};
  white-space: pre-wrap;
  word-break: break-word;
  line-height: 1.6;
  margin: 0;
`;

const OutputMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  flex-wrap: wrap;
`;

const OutputLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${p => p.theme.text.muted};
  text-transform: uppercase;
  letter-spacing: 0.4px;
  display: block;
  margin: 8px 0 4px;
`;

// ─── Constants ─────────────────────────────────────────────────────────────────

const LANGUAGES = [
  { id: 71, name: 'Python 3' },
  { id: 63, name: 'JavaScript' },
  { id: 54, name: 'C++ 17' },
  { id: 62, name: 'Java' },
  { id: 73, name: 'Rust' },
  { id: 60, name: 'Go' },
];

const BOILERPLATE: Record<number, string> = {
  71: `import sys\ninput = sys.stdin.readline\n\ndef solve():\n    pass\n\nsolve()\n`,
  63: `process.stdin.resume();\nprocess.stdin.setEncoding('utf-8');\nlet _input = '';\nprocess.stdin.on('data', d => _input += d);\nprocess.stdin.on('end', () => {\n    const lines = _input.trim().split('\\n');\n    // solution here\n});\n`,
  54: `#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(NULL);\n    \n    return 0;\n}\n`,
  62: `import java.util.*;\nimport java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        \n    }\n}\n`,
  73: `use std::io::{self, BufRead};\n\nfn main() {\n    let stdin = io::stdin();\n    for line in stdin.lock().lines() {\n        let _line = line.unwrap();\n    }\n}\n`,
  60: `package main\n\nimport (\n    "bufio"\n    "fmt"\n    "os"\n)\n\nfunc main() {\n    reader := bufio.NewReader(os.Stdin)\n    _ = reader\n    fmt.Println()\n}\n`,
};

// ─── Component ─────────────────────────────────────────────────────────────────

type BottomTab = 'input' | 'output';
type OutputMode = 'run' | 'submit';

export default function ProblemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: problem, isLoading, isError } = useProblem(id!);
  const { mutateAsync: submit, isPending: isSubmitting } = useSubmit();
  const { mutateAsync: run, isPending: isRunning } = useRun();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [languageId, setLanguageId] = useState(71);
  const [code, setCode] = useState(BOILERPLATE[71]);
  const [customInput, setCustomInput] = useState('');
  const [bottomTab, setBottomTab] = useState<BottomTab>('input');
  const [outputMode, setOutputMode] = useState<OutputMode>('run');
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);

  const handleLanguageChange = (newId: number) => {
    setLanguageId(newId);
    setCode(BOILERPLATE[newId] ?? '');
  };

  const handleRun = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const result = await run({ sourceCode: code, languageId, stdin: customInput });
      setRunResult(result);
      setOutputMode('run');
      setBottomTab('output');
    } catch {
      // error handled by API interceptor
    }
  }, [code, languageId, customInput, isAuthenticated, run]);

  const handleSubmit = useCallback(async () => {
    if (!id || !isAuthenticated) return;
    try {
      const result = await submit({ problemId: id, languageId, sourceCode: code });
      setSubmission(result);
      setOutputMode('submit');
      setBottomTab('output');
    } catch {
      // error handled by API interceptor
    }
  }, [id, languageId, code, isAuthenticated, submit]);

  if (isLoading) {
    return (
      <Layout>
        <PageLoader style={{ flex: 1 }}><Spinner /></PageLoader>
      </Layout>
    );
  }

  if (isError || !problem) {
    return (
      <Layout>
        <ErrorState>Problem tidak ditemukan.</ErrorState>
      </Layout>
    );
  }

  const allPassed = submission && submission.passed === submission.total;
  const isPending = isSubmitting || isRunning;

  return (
    <Layout>
      {/* ── Left: Problem ── */}
      <LeftPanel>
        <PanelHeader>
          <ProblemTitle>{problem.title}</ProblemTitle>
          <Meta>
            <DifficultyBadge difficulty={problem.difficulty}>{problem.difficulty}</DifficultyBadge>
            <LimitInfo>⏱ {problem.time_limit_ms} ms</LimitInfo>
            <LimitInfo>💾 {problem.memory_limit_kb} KB</LimitInfo>
          </Meta>
        </PanelHeader>

        <ScrollArea>
          <Description>{problem.description}</Description>

          {problem.sample_test_cases?.length > 0 && (
            <>
              <SectionTitle>Contoh</SectionTitle>
              {problem.sample_test_cases.map((tc, i) => (
                <TestCaseCard key={tc.id}>
                  <IOLabel>Input {i + 1}</IOLabel>
                  <IOValue>{tc.input}</IOValue>
                  <IOLabel style={{ marginTop: 10 }}>Output {i + 1}</IOLabel>
                  <IOValue>{tc.expected_output}</IOValue>
                </TestCaseCard>
              ))}
            </>
          )}
        </ScrollArea>
      </LeftPanel>

      {/* ── Right: Editor ── */}
      <RightPanel>
        <EditorToolbar>
          <Select
            value={languageId}
            onChange={e => handleLanguageChange(Number(e.target.value))}
            style={{ width: 150 }}
          >
            {LANGUAGES.map(l => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </Select>
          <Spacer />
          {isAuthenticated && (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleRun}
                disabled={isPending}
              >
                {isRunning
                  ? <><Spinner style={{ width: 12, height: 12, borderWidth: 2 }} /> Running...</>
                  : '▷  Run'}
              </Button>
              <Button
                variant="success"
                size="sm"
                onClick={handleSubmit}
                disabled={isPending}
              >
                {isSubmitting
                  ? <><Spinner style={{ width: 12, height: 12, borderWidth: 2 }} /> Submitting...</>
                  : '▶  Submit'}
              </Button>
            </>
          )}
        </EditorToolbar>

        <EditorArea>
          <CodeEditor
            value={code}
            onChange={setCode}
            languageId={languageId}
            onRunShortcut={handleRun}
          />
        </EditorArea>

        {/* Bottom Panel */}
        {isAuthenticated ? (
          <BottomPanel>
            <BottomTabs>
              <BottomTab $active={bottomTab === 'input'} onClick={() => setBottomTab('input')}>
                Input
              </BottomTab>
              <BottomTab $active={bottomTab === 'output'} onClick={() => setBottomTab('output')}>
                Output
              </BottomTab>
            </BottomTabs>

            <BottomContent>
              {bottomTab === 'input' && (
                <CustomInput
                  placeholder="Masukkan custom input di sini, lalu klik Run..."
                  value={customInput}
                  onChange={e => setCustomInput(e.target.value)}
                />
              )}

              {bottomTab === 'output' && outputMode === 'run' && runResult && (
                <>
                  <OutputMeta>
                    <Badge variant={runResult.status === 'accepted' ? 'success' : runResult.status === 'compilation_error' ? 'danger' : 'default'}>
                      {runResult.status}
                    </Badge>
                    {runResult.time_ms != null && (
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{runResult.time_ms} ms</span>
                    )}
                  </OutputMeta>
                  {runResult.compile_output && (
                    <>
                      <OutputLabel>Compile Output</OutputLabel>
                      <OutputBlock>{runResult.compile_output}</OutputBlock>
                    </>
                  )}
                  {runResult.stderr && (
                    <>
                      <OutputLabel>Stderr</OutputLabel>
                      <OutputBlock style={{ color: 'var(--accent-danger)' }}>{runResult.stderr}</OutputBlock>
                    </>
                  )}
                  <OutputLabel>Stdout</OutputLabel>
                  <OutputBlock>{runResult.stdout ?? '(no output)'}</OutputBlock>
                </>
              )}

              {bottomTab === 'output' && outputMode === 'submit' && submission && (
                <>
                  <ResultHeader>
                    <ResultTitle $ok={!!allPassed}>
                      {allPassed ? '✓ Accepted' : `✗ ${submission.passed}/${submission.total} passed`}
                    </ResultTitle>
                    <Badge variant={allPassed ? 'success' : 'danger'}>
                      {submission.status}
                    </Badge>
                  </ResultHeader>
                  <ResultGrid>
                    {submission.results.map((r, i) => {
                      const ok = r.status === 'accepted';
                      return (
                        <TestResult key={r.test_case_id} $ok={ok}>
                          <span>Test {i + 1}</span>
                          <span>·</span>
                          <span>{r.status}</span>
                          {r.time != null && <span style={{ opacity: 0.65 }}>{r.time} ms</span>}
                        </TestResult>
                      );
                    })}
                  </ResultGrid>
                </>
              )}

              {bottomTab === 'output' && !runResult && !submission && (
                <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  Klik Run untuk melihat output, atau Submit untuk menilai semua test case.
                </span>
              )}
            </BottomContent>
          </BottomPanel>
        ) : (
          <LoginPrompt>
            <span onClick={() => navigate('/login')}>Login</span> untuk menjalankan dan submit kode kamu
          </LoginPrompt>
        )}
      </RightPanel>
    </Layout>
  );
}
