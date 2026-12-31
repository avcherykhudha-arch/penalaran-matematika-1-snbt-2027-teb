import katex from 'katex';
import { Fragment, useMemo } from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

type Token =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'inlineMath'; value: string }
  | { type: 'displayMath'; value: string }
  | { type: 'newline' };

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  // Matches: $$display math$$, $inline math$, **bold**, or \n
  const pattern = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*|\n)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw === '\n') {
      tokens.push({ type: 'newline' });
    } else if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'displayMath', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({ type: 'inlineMath', value: raw.slice(1, -1).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) });
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

function renderKatexSafe(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      output: 'html',
    });
  } catch {
    return latex;
  }
}

export function MathText({ text, className = '' }: MathTextProps) {
  const tokens = useMemo(() => tokenize(text), [text]);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'newline') {
          return <br key={idx} />;
        }
        if (tok.type === 'text') {
          return <Fragment key={idx}>{tok.value}</Fragment>;
        }
        if (tok.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-slate-900">
              <MathText text={tok.value} />
            </strong>
          );
        }
        if (tok.type === 'inlineMath') {
          const html = renderKatexSafe(tok.value, false);
          return (
            <span
              key={idx}
              className="inline-block align-baseline mx-[0.06em]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        const html = renderKatexSafe(tok.value, true);
        return (
          <span
            key={idx}
            className="block my-2 overflow-x-auto max-w-full"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
