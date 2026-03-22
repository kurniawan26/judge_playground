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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
`;

const ProblemCard = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.15s;
  box-shadow: ${p => p.theme.shadow.sm};

  &:hover {
    border-color: ${p => p.theme.accent.primary};
    transform: translateY(-2px);
    box-shadow: ${p => p.theme.shadow.md};
  }
`;

const ProblemName = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: ${p => p.theme.text.primary};
  margin-bottom: 12px;
  line-height: 1.4;
`;

const CardMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const EmptyState = styled.div`
  text-align: center;
  color: ${p => p.theme.text.muted};
  font-size: 14px;
  padding: 60px 24px;
`;

export default function SubmissionsPage() {
  const { data: problems, isLoading, isError } = useProblems();
  const navigate = useNavigate();

  if (isLoading) return <PageLoader><Spinner /></PageLoader>;

  const active = problems?.filter(p => p.is_active) ?? [];

  return (
    <Page>
      <Header>
        <Title>My Submissions</Title>
        <Subtitle>Pilih soal untuk melihat riwayat submission kamu</Subtitle>
      </Header>

      {isError ? (
        <EmptyState>Gagal memuat problems.</EmptyState>
      ) : active.length === 0 ? (
        <EmptyState>Belum ada soal tersedia.</EmptyState>
      ) : (
        <Grid>
          {active.map(p => (
            <ProblemCard key={p.id} onClick={() => navigate(`/problems/${p.id}`)}>
              <ProblemName>{p.title}</ProblemName>
              <CardMeta>
                <DifficultyBadge difficulty={p.difficulty}>{p.difficulty}</DifficultyBadge>
              </CardMeta>
            </ProblemCard>
          ))}
        </Grid>
      )}
    </Page>
  );
}
