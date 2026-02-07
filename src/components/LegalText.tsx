import type { ReactNode } from 'react';

interface LegalTextProps {
  content: string;
}

function formatInlineMarkdown(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /\*\*(.+?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    parts.push(<strong key={match.index}>{match[1]}</strong>);
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export default function LegalText({ content }: LegalTextProps) {
  const lines = content.split('\n');
  const elements: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip empty lines
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Collect consecutive bullet lines into a <ul>
    if (line.trim().startsWith('•')) {
      const items: ReactNode[] = [];
      while (i < lines.length && lines[i].trim().startsWith('•')) {
        const bulletText = lines[i].trim().slice(1).trim();
        items.push(<li key={i}>{formatInlineMarkdown(bulletText)}</li>);
        i++;
      }
      elements.push(<ul key={`ul-${i}`}>{items}</ul>);
      continue;
    }

    // Regular line as <p>
    elements.push(<p key={i}>{formatInlineMarkdown(line)}</p>);
    i++;
  }

  return <>{elements}</>;
}
