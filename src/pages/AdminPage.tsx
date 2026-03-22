import { useState } from 'react';
import styled from 'styled-components';
import {
  useProblems, useProblem, useCreateProblem, useUpdateProblem, useDeleteProblem,
  useCreateTestCase, useDeleteTestCase,
} from '../hooks/useQueries';
import {
  Button, Badge, DifficultyBadge, Spinner, PageLoader,
  Input, Textarea, Select, Label, Divider,
} from '../components/ui';
import type { Problem } from '../api';

// ─── Styled ────────────────────────────────────────────────────────────────────

const Page = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 24px;
`;

const Header = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 16px;
  flex-wrap: wrap;
`;

const Title = styled.h1`
  font-family: ${p => p.theme.font.display};
  font-size: 28px;
  font-weight: 800;
  color: ${p => p.theme.text.primary};
  display: flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: ${p => p.theme.accent.primary};
    border-radius: 50%;
    box-shadow: 0 0 10px ${p => p.theme.accent.primary};
  }
`;

const Subtitle = styled.p`
  font-size: 13px;
  color: ${p => p.theme.text.muted};
  margin-top: 4px;
`;

const Table = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${p => p.theme.shadow.sm};
  margin-bottom: 24px;
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 120px 100px 80px 140px;
  padding: 12px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  background: ${p => p.theme.bg.tertiary};
`;

const Th = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${p => p.theme.text.muted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 120px 100px 80px 140px;
  padding: 14px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  align-items: center;

  &:last-child { border-bottom: none; }
  &:hover { background: ${p => p.theme.bg.tertiary}; }
`;

const ProblemTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${p => p.theme.text.primary};
`;

const Actions = styled.div`
  display: flex;
  gap: 6px;
`;

const EmptyState = styled.div`
  padding: 60px 24px;
  text-align: center;
  color: ${p => p.theme.text.muted};
  font-size: 14px;
`;

// ─── Modal ─────────────────────────────────────────────────────────────────────

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${p => p.theme.bg.overlay};
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const Modal = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 640px;
  max-height: 85vh;
  overflow-y: auto;
  box-shadow: ${p => p.theme.shadow.lg};
`;

const ModalTitle = styled.h2`
  font-family: ${p => p.theme.font.display};
  font-size: 20px;
  font-weight: 700;
  color: ${p => p.theme.text.primary};
  margin-bottom: 24px;
`;

const Field = styled.div`
  margin-bottom: 16px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
`;

// ─── Test Case Section ─────────────────────────────────────────────────────────

const TCSection = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${p => p.theme.shadow.sm};
`;

const TCHeader = styled.div`
  padding: 14px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  background: ${p => p.theme.bg.tertiary};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const TCTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
`;

const TCRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr auto auto;
  gap: 8px;
  align-items: start;
  padding: 12px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};

  &:last-child { border-bottom: none; }
`;

const TCValue = styled.pre`
  font-family: ${p => p.theme.font.mono};
  font-size: 12px;
  color: ${p => p.theme.text.primary};
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 6px;
  padding: 8px 10px;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 80px;
  overflow-y: auto;
`;

const TCEmpty = styled.div`
  padding: 24px;
  text-align: center;
  color: ${p => p.theme.text.muted};
  font-size: 13px;
`;

// ─── Problem Form State ─────────────────────────────────────────────────────────

interface ProblemForm {
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  time_limit_ms: number;
  memory_limit_kb: number;
  is_active: boolean;
}

const emptyForm = (): ProblemForm => ({
  title: '',
  description: '',
  difficulty: 'easy',
  time_limit_ms: 2000,
  memory_limit_kb: 65536,
  is_active: true,
});

function problemToForm(p: Problem): ProblemForm {
  return {
    title: p.title,
    description: p.description,
    difficulty: p.difficulty,
    time_limit_ms: p.time_limit_ms,
    memory_limit_kb: p.memory_limit_kb,
    is_active: p.is_active,
  };
}

// ─── Test Case Form ─────────────────────────────────────────────────────────────

interface TCFormProps {
  problemId: string;
  onClose: () => void;
}

function TestCaseForm({ problemId, onClose }: TCFormProps) {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isExample, setIsExample] = useState(true);
  const { mutateAsync: createTC, isPending } = useCreateTestCase(problemId);

  const handleSave = async () => {
    if (!input.trim() || !output.trim()) return;
    await createTC({ input, expected_output: output, is_example: isExample, order: 0 });
    onClose();
  };

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={e => e.stopPropagation()}>
        <ModalTitle>Tambah Test Case</ModalTitle>
        <Field>
          <Label>Input</Label>
          <Textarea
            placeholder="Input untuk test case ini..."
            value={input}
            onChange={e => setInput(e.target.value)}
            style={{ minHeight: 100, fontFamily: 'monospace' }}
          />
        </Field>
        <Field>
          <Label>Expected Output</Label>
          <Textarea
            placeholder="Output yang diharapkan..."
            value={output}
            onChange={e => setOutput(e.target.value)}
            style={{ minHeight: 100, fontFamily: 'monospace' }}
          />
        </Field>
        <Field>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
            <input type="checkbox" checked={isExample} onChange={e => setIsExample(e.target.checked)} />
            Tampilkan sebagai contoh (sample)
          </label>
        </Field>
        <ModalFooter>
          <Button variant="ghost" size="sm" onClick={onClose}>Batal</Button>
          <Button size="sm" onClick={handleSave} disabled={isPending || !input.trim() || !output.trim()}>
            {isPending ? 'Menyimpan...' : 'Simpan'}
          </Button>
        </ModalFooter>
      </Modal>
    </Overlay>
  );
}

// ─── Problem Form Modal ─────────────────────────────────────────────────────────

interface ProblemFormModalProps {
  initial?: Problem;
  onClose: () => void;
}

function ProblemFormModal({ initial, onClose }: ProblemFormModalProps) {
  const [form, setForm] = useState<ProblemForm>(initial ? problemToForm(initial) : emptyForm());
  const [showTCForm, setShowTCForm] = useState(false);
  const { mutateAsync: create, isPending: creating } = useCreateProblem();
  const { mutateAsync: update, isPending: updating } = useUpdateProblem(initial?.id ?? '');
  const { mutateAsync: deleteTC } = useDeleteTestCase(initial?.id ?? '');
  const { data: problemDetail } = useProblem(initial?.id ?? '');

  const isPending = creating || updating;

  const set = <K extends keyof ProblemForm>(k: K, v: ProblemForm[K]) =>
    setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    if (initial) {
      await update(form);
    } else {
      await create(form);
    }
    onClose();
  };

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={e => e.stopPropagation()}>
        <ModalTitle>{initial ? 'Edit Problem' : 'Buat Problem Baru'}</ModalTitle>

        <Field>
          <Label>Judul</Label>
          <Input
            placeholder="Judul soal..."
            value={form.title}
            onChange={e => set('title', e.target.value)}
          />
        </Field>

        <Field>
          <Label>Deskripsi</Label>
          <Textarea
            placeholder="Deskripsi soal (mendukung teks biasa)..."
            value={form.description}
            onChange={e => set('description', e.target.value)}
            style={{ minHeight: 180 }}
          />
        </Field>

        <Row>
          <Field>
            <Label>Difficulty</Label>
            <Select
              value={form.difficulty}
              onChange={e => set('difficulty', e.target.value as ProblemForm['difficulty'])}
              style={{ width: '100%' }}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </Select>
          </Field>
          <Field>
            <Label>Status</Label>
            <Select
              value={form.is_active ? 'active' : 'inactive'}
              onChange={e => set('is_active', e.target.value === 'active')}
              style={{ width: '100%' }}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Select>
          </Field>
        </Row>

        <Row>
          <Field>
            <Label>Time Limit (ms)</Label>
            <Input
              type="number"
              value={form.time_limit_ms}
              onChange={e => set('time_limit_ms', Number(e.target.value))}
              min={100}
              max={10000}
            />
          </Field>
          <Field>
            <Label>Memory Limit (KB)</Label>
            <Input
              type="number"
              value={form.memory_limit_kb}
              onChange={e => set('memory_limit_kb', Number(e.target.value))}
              min={1024}
              max={524288}
            />
          </Field>
        </Row>

        {/* Test Cases (edit mode only) */}
        {initial && (
          <>
            <Divider />
            <TCSection>
              <TCHeader>
                <TCTitle>Test Cases ({problemDetail?.sample_test_cases?.length ?? 0})</TCTitle>
                <Button size="sm" variant="secondary" onClick={() => setShowTCForm(true)}>
                  + Tambah
                </Button>
              </TCHeader>

              {!problemDetail?.sample_test_cases?.length ? (
                <TCEmpty>Belum ada test case.</TCEmpty>
              ) : (
                problemDetail.sample_test_cases.map((tc) => (
                  <TCRow key={tc.id}>
                    <div>
                      <Label>Input</Label>
                      <TCValue>{tc.input}</TCValue>
                    </div>
                    <div>
                      <Label>Output</Label>
                      <TCValue>{tc.expected_output}</TCValue>
                    </div>
                    <Badge variant={tc.is_example ? 'info' : 'default'} style={{ marginTop: 20 }}>
                      {tc.is_example ? 'sample' : 'hidden'}
                    </Badge>
                    <Button
                      variant="danger"
                      size="sm"
                      style={{ marginTop: 20 }}
                      onClick={() => deleteTC(tc.id)}
                    >
                      ✕
                    </Button>
                  </TCRow>
                ))
              )}
            </TCSection>
          </>
        )}

        <ModalFooter>
          <Button variant="ghost" size="sm" onClick={onClose}>Batal</Button>
          <Button size="sm" onClick={handleSave} disabled={isPending || !form.title.trim()}>
            {isPending ? 'Menyimpan...' : initial ? 'Simpan Perubahan' : 'Buat Problem'}
          </Button>
        </ModalFooter>
      </Modal>

      {showTCForm && initial && (
        <TestCaseForm problemId={initial.id} onClose={() => setShowTCForm(false)} />
      )}
    </Overlay>
  );
}

// ─── AdminPage ─────────────────────────────────────────────────────────────────

export default function AdminPage() {
  const { data: problems, isLoading, isError } = useProblems();
  const { mutateAsync: deleteProblem } = useDeleteProblem();
  const [showCreate, setShowCreate] = useState(false);
  const [editing, setEditing] = useState<Problem | null>(null);

  if (isLoading) return <PageLoader><Spinner /></PageLoader>;

  return (
    <Page>
      <Header>
        <div>
          <Title>Admin</Title>
          <Subtitle>{problems?.length ?? 0} problems terdaftar</Subtitle>
        </div>
        <Button onClick={() => setShowCreate(true)}>+ Problem Baru</Button>
      </Header>

      <Table>
        <TableHeader>
          <Th>Title</Th>
          <Th>Difficulty</Th>
          <Th>Status</Th>
          <Th>Test Cases</Th>
          <Th>Actions</Th>
        </TableHeader>

        {isError ? (
          <EmptyState>Gagal memuat data.</EmptyState>
        ) : !problems?.length ? (
          <EmptyState>Belum ada problem. Buat yang pertama!</EmptyState>
        ) : (
          problems.map(p => (
            <TableRow key={p.id}>
              <ProblemTitle>{p.title}</ProblemTitle>
              <DifficultyBadge difficulty={p.difficulty}>{p.difficulty}</DifficultyBadge>
              <Badge variant={p.is_active ? 'success' : 'default'}>
                {p.is_active ? 'active' : 'inactive'}
              </Badge>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {p.sample_test_cases?.length ?? 0}
              </span>
              <Actions>
                <Button variant="secondary" size="sm" onClick={() => setEditing(p)}>Edit</Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    if (confirm(`Hapus "${p.title}"?`)) deleteProblem(p.id);
                  }}
                >
                  Hapus
                </Button>
              </Actions>
            </TableRow>
          ))
        )}
      </Table>

      {showCreate && <ProblemFormModal onClose={() => setShowCreate(false)} />}
      {editing && <ProblemFormModal initial={editing} onClose={() => setEditing(null)} />}
    </Page>
  );
}
