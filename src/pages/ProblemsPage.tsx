import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useProblems } from '../hooks/useQueries';
import { DifficultyBadge, Spinner, PageLoader } from '../components/ui';

const Page = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 24px;
`;

const Header = styled.div`
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-family: ${p => p.theme.font.display};
  font-size: 28px;
  font-weight: 800;
  color: ${p => p.theme.text.primary};
  margin-bottom: 4px;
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
  font-size: 14px;
  color: ${p => p.theme.text.muted};
`;

const Toolbar = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  align-items: center;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 8px;
  color: ${p => p.theme.text.primary};
  font-family: ${p => p.theme.font.sans};
  font-size: 14px;
  padding: 9px 14px;
  outline: none;
  transition: border-color 0.15s;

  &::placeholder { color: ${p => p.theme.text.muted}; }
  &:focus { border-color: ${p => p.theme.border.focus}; }
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 4px;
`;

const FilterBtn = styled.button<{ $active?: boolean }>`
  font-size: 13px;
  font-weight: 500;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid ${p => p.$active ? p.theme.accent.primary : p.theme.border.default};
  background: ${p => p.$active ? p.theme.accent.primary + '18' : 'transparent'};
  color: ${p => p.$active ? p.theme.accent.primary : p.theme.text.secondary};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: ${p => p.theme.accent.primary};
    color: ${p => p.theme.accent.primary};
  }
`;

const Table = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${p => p.theme.shadow.sm};
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr 130px;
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
  grid-template-columns: 60px 1fr 130px;
  padding: 14px 20px;
  border-bottom: 1px solid ${p => p.theme.border.default};
  cursor: pointer;
  transition: background 0.1s;
  align-items: center;

  &:last-child { border-bottom: none; }
  &:hover { background: ${p => p.theme.bg.tertiary}; }
`;

const ProblemNum = styled.span`
  font-size: 13px;
  color: ${p => p.theme.text.muted};
  font-family: ${p => p.theme.font.mono};
`;

const ProblemTitle = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${p => p.theme.text.primary};
`;

const EmptyState = styled.div`
  padding: 60px 24px;
  text-align: center;
  color: ${p => p.theme.text.muted};
  font-size: 14px;
`;

const DIFFICULTIES = ['all', 'easy', 'medium', 'hard'] as const;
type Difficulty = typeof DIFFICULTIES[number];

export default function ProblemsPage() {
  const { data: problems, isLoading, isError } = useProblems();
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('all');
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    if (!problems) return [];
    return problems.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchDiff = difficulty === 'all' || p.difficulty === difficulty;
      return matchSearch && matchDiff && p.is_active;
    });
  }, [problems, search, difficulty]);

  if (isLoading) return <PageLoader><Spinner /></PageLoader>;
  if (isError) return <Page><EmptyState>Gagal memuat problems. Pastikan server berjalan.</EmptyState></Page>;

  const activeCount = problems?.filter(p => p.is_active).length ?? 0;

  return (
    <Page>
      <Header>
        <Title>Problems</Title>
        <Subtitle>{activeCount} soal tersedia</Subtitle>
      </Header>

      <Toolbar>
        <SearchInput
          placeholder="Cari soal..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <FilterGroup>
          {DIFFICULTIES.map(d => (
            <FilterBtn key={d} $active={difficulty === d} onClick={() => setDifficulty(d)}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </FilterBtn>
          ))}
        </FilterGroup>
      </Toolbar>

      <Table>
        <TableHeader>
          <Th>#</Th>
          <Th>Title</Th>
          <Th>Difficulty</Th>
        </TableHeader>
        {filtered.length === 0 ? (
          <EmptyState>Tidak ada soal yang cocok.</EmptyState>
        ) : (
          filtered.map((problem, i) => (
            <TableRow key={problem.id} onClick={() => navigate(`/problems/${problem.id}`)}>
              <ProblemNum>{i + 1}</ProblemNum>
              <ProblemTitle>{problem.title}</ProblemTitle>
              <DifficultyBadge difficulty={problem.difficulty}>{problem.difficulty}</DifficultyBadge>
            </TableRow>
          ))
        )}
      </Table>
    </Page>
  );
}
