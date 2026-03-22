import styled, { css } from 'styled-components';

// ─── Button ───────────────────────────────────────────────────────────────────

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: ${p => p.theme.font.sans};
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  ${p => p.fullWidth && 'width: 100%;'}

  ${p => p.size === 'sm' && css`font-size: 12px; padding: 6px 12px; border-radius: 6px;`}
  ${p => (p.size === 'md' || !p.size) && css`font-size: 14px; padding: 9px 18px;`}
  ${p => p.size === 'lg' && css`font-size: 15px; padding: 12px 24px;`}

  ${p => (p.variant === 'primary' || !p.variant) && css`
    background: ${p.theme.accent.primary};
    color: white;
    &:hover { background: ${p.theme.accent.primaryHover}; transform: translateY(-1px); box-shadow: ${p.theme.shadow.md}; }
    &:active { transform: translateY(0); }
    &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  `}

  ${p => p.variant === 'secondary' && css`
    background: ${p.theme.surface.raised};
    color: ${p.theme.text.primary};
    border: 1px solid ${p.theme.border.default};
    &:hover { border-color: ${p.theme.border.focus}; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  `}

  ${p => p.variant === 'danger' && css`
    background: ${p.theme.accent.dangerBg};
    color: ${p.theme.accent.danger};
    border: 1px solid ${p.theme.accent.danger}40;
    &:hover { background: ${p.theme.accent.danger}; color: white; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  `}

  ${p => p.variant === 'success' && css`
    background: ${p.theme.accent.success};
    color: white;
    &:hover { opacity: 0.9; transform: translateY(-1px); }
    &:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  `}

  ${p => p.variant === 'ghost' && css`
    background: transparent;
    color: ${p.theme.text.secondary};
    &:hover { background: ${p.theme.bg.tertiary}; color: ${p.theme.text.primary}; }
  `}
`;

// ─── Badge ────────────────────────────────────────────────────────────────────

interface BadgeProps {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default';
}

export const Badge = styled.span<BadgeProps>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 100px;
  letter-spacing: 0.3px;

  ${p => (!p.variant || p.variant === 'default') && css`
    background: ${p.theme.bg.tertiary};
    color: ${p.theme.text.secondary};
  `}
  ${p => p.variant === 'success' && css`
    background: ${p.theme.accent.successBg};
    color: ${p.theme.accent.success};
  `}
  ${p => p.variant === 'warning' && css`
    background: ${p.theme.accent.warningBg};
    color: ${p.theme.accent.warning};
  `}
  ${p => p.variant === 'danger' && css`
    background: ${p.theme.accent.dangerBg};
    color: ${p.theme.accent.danger};
  `}
  ${p => p.variant === 'info' && css`
    background: ${p.theme.accent.infoBg};
    color: ${p.theme.accent.info};
  `}
`;

// ─── Card ─────────────────────────────────────────────────────────────────────

export const Card = styled.div`
  background: ${p => p.theme.surface.default};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 12px;
  padding: 20px;
  box-shadow: ${p => p.theme.shadow.sm};
`;

// ─── Input ────────────────────────────────────────────────────────────────────

export const Input = styled.input`
  width: 100%;
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 8px;
  color: ${p => p.theme.text.primary};
  font-family: ${p => p.theme.font.sans};
  font-size: 14px;
  padding: 10px 14px;
  outline: none;
  transition: border-color 0.15s;

  &::placeholder { color: ${p => p.theme.text.muted}; }
  &:focus { border-color: ${p => p.theme.border.focus}; }
`;

export const Textarea = styled.textarea`
  width: 100%;
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 8px;
  color: ${p => p.theme.text.primary};
  font-family: ${p => p.theme.font.sans};
  font-size: 14px;
  padding: 10px 14px;
  outline: none;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.15s;

  &::placeholder { color: ${p => p.theme.text.muted}; }
  &:focus { border-color: ${p => p.theme.border.focus}; }
`;

export const Select = styled.select`
  background: ${p => p.theme.surface.sunken};
  border: 1px solid ${p => p.theme.border.default};
  border-radius: 8px;
  color: ${p => p.theme.text.primary};
  font-family: ${p => p.theme.font.sans};
  font-size: 13px;
  padding: 8px 12px;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;

  &:focus { border-color: ${p => p.theme.border.focus}; }
`;

// ─── Label ────────────────────────────────────────────────────────────────────

export const Label = styled.label`
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: ${p => p.theme.text.secondary};
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 6px;
`;

// ─── Divider ──────────────────────────────────────────────────────────────────

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${p => p.theme.border.default};
  margin: 16px 0;
`;

// ─── Spinner ──────────────────────────────────────────────────────────────────

export const Spinner = styled.div`
  width: 20px; height: 20px;
  border: 2px solid ${p => p.theme.border.default};
  border-top-color: ${p => p.theme.accent.primary};
  border-radius: 50%;
  animation: spin 0.7s linear infinite;

  @keyframes spin { to { transform: rotate(360deg); } }
`;

export const PageLoader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 300px;
`;

// ─── Difficulty Badge ─────────────────────────────────────────────────────────

export const DifficultyBadge = styled.span<{ difficulty: string }>`
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 100px;
  text-transform: capitalize;
  letter-spacing: 0.3px;

  ${p => p.difficulty === 'easy' && css`
    background: ${p.theme.difficulty.easyBg};
    color: ${p.theme.difficulty.easy};
  `}
  ${p => p.difficulty === 'medium' && css`
    background: ${p.theme.difficulty.mediumBg};
    color: ${p.theme.difficulty.medium};
  `}
  ${p => p.difficulty === 'hard' && css`
    background: ${p.theme.difficulty.hardBg};
    color: ${p.theme.difficulty.hard};
  `}
`;