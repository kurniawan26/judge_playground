import { useEffect, useRef, useCallback } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { EditorState, StateEffect } from '@codemirror/state';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { cpp } from '@codemirror/lang-cpp';
import { java } from '@codemirror/lang-java';
import { rust } from '@codemirror/lang-rust';
import { go } from '@codemirror/lang-go';
import { oneDark } from '@codemirror/theme-one-dark';
import { keymap } from '@codemirror/view';
import { defaultKeymap, indentWithTab } from '@codemirror/commands';
import styled, { useTheme } from 'styled-components';

// Language ID → CodeMirror extension
const getLanguageExtension = (languageId: number) => {
  switch (languageId) {
    case 71: return python();
    case 63: return javascript();
    case 54: case 50: return cpp();
    case 62: case 78: return java();
    case 73: return rust();
    case 60: return go();
    default: return python();
  }
};

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  languageId: number;
  onRunShortcut?: () => void;
}

const Wrapper = styled.div`
  height: 100%;
  overflow: hidden;

  .cm-editor {
    height: 100%;
    font-family: ${p => p.theme.font.mono};
    font-size: 13.5px;
    line-height: 1.7;
  }

  .cm-editor.cm-focused {
    outline: none;
  }

  .cm-scroller {
    overflow: auto;
    font-family: ${p => p.theme.font.mono} !important;
  }

  /* Light mode overrides */
  .cm-editor:not(.cm-theme-dark) {
    background: ${p => p.theme.surface.default};
    color: ${p => p.theme.text.primary};
  }

  .cm-gutters {
    background: ${p => p.theme.bg.tertiary} !important;
    border-right: 1px solid ${p => p.theme.border.default} !important;
    color: ${p => p.theme.text.muted} !important;
  }
`;

export default function CodeEditor({ value, onChange, languageId, onRunShortcut }: CodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const theme = useTheme();

  const buildExtensions = useCallback(() => {
    const extensions = [
      basicSetup,
      getLanguageExtension(languageId),
      keymap.of([
        ...defaultKeymap,
        indentWithTab,
        // Ctrl+Enter / Cmd+Enter → run
        {
          key: 'Ctrl-Enter',
          run: () => { onRunShortcut?.(); return true; },
        },
        {
          key: 'Mod-Enter',
          run: () => { onRunShortcut?.(); return true; },
        },
      ]),
      EditorView.updateListener.of((update: import('@codemirror/view').ViewUpdate) => {
        if (update.docChanged) {
          onChange(update.state.doc.toString());
        }
      }),
      EditorView.theme({
        '&': { height: '100%' },
        '.cm-content': { padding: '12px 0' },
      }),
    ];

    if (theme.mode === 'dark') extensions.push(oneDark);

    return extensions;
  }, [languageId, theme.mode, onChange, onRunShortcut]);

  // Init editor
  useEffect(() => {
    if (!editorRef.current) return;

    const state = EditorState.create({
      doc: value,
      extensions: buildExtensions(),
    });

    const view = new EditorView({ state, parent: editorRef.current });
    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update language / theme ketika berubah
  useEffect(() => {
    if (!viewRef.current) return;
    viewRef.current.dispatch({
      effects: StateEffect.reconfigure.of(buildExtensions()),
    });
  }, [languageId, theme.mode, buildExtensions]);

  // Sync value dari luar (misal: ganti boilerplate saat ganti bahasa)
  useEffect(() => {
    if (!viewRef.current) return;
    const current = viewRef.current.state.doc.toString();
    if (current !== value) {
      viewRef.current.dispatch({
        changes: { from: 0, to: current.length, insert: value },
      });
    }
  }, [value]);

  return <Wrapper ref={editorRef} />;
}