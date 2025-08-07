import React from 'react';

interface FormattedTextProps {
  rawText: string;
}

// Detect likely section titles (same logic)
const isLikelySectionTitle = (text: string) => {
  const wordCount = text.trim().split(/\s+/).length;
  const isShort = wordCount <= 8;
  const isTitleCased = /^[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*$/.test(text.trim());
  const isAllCaps = text.trim().toUpperCase() === text.trim();
  const noPunctuationEnd = !/[.!?]$/.test(text.trim());
  return isShort && (isTitleCased || isAllCaps) && noPunctuationEnd;
};

// Remove outer double quotes if present
const stripOuterQuotes = (text: string) => {
  if (text.startsWith('"') && text.endsWith('"')) {
    return text.slice(1, -1);
  }
  return text;
};

// Inline code formatter - detects backticks, attributes, hex colors
const formatInlineCode = (text: string) => {
  // Regex to match backtick code, attributes with quotes, hex color codes
  const regex =
    /(`[^`]+`|\b(?:aria|data|role|className|alt|id|type|name|for)=("[^"]*")|#[0-9A-Fa-f]{3,6}\b)/g;

  return text.split(regex).map((part, i) => {
    if (!part) return null;

    const isCode =
      (part.startsWith('`') && part.endsWith('`')) ||
      /^(aria|data|role|className|alt|id|type|name|for)=/.test(part) ||
      /^#[0-9A-Fa-f]{3,6}$/.test(part);

    return isCode ? (
      <code
        key={i}
        style={{
          background: '#f5f5f5',
          fontFamily: 'monospace',
          fontSize: '90%',
          padding: '2px 4px',
          borderRadius: '4px',
          color: part.startsWith('#') ? part : undefined,
        }}
      >
        {part.replace(/`/g, '')}
      </code>
    ) : (
      part
    );
  });
};

const FormattedText: React.FC<FormattedTextProps> = ({ rawText }) => {
  // Replace escaped newlines with real newlines
  const cleanText = rawText.replace(/\\n/g, '\n');
  const paragraphs = cleanText.split(/\n\s*\n/);

  return (
    <div style={{ fontSize: '16px', lineHeight: '1.6' }}>
      {paragraphs.map((para, idx) => {
        const trimmed = para.trim();

        if (isLikelySectionTitle(trimmed)) {
          return (
            <p
              key={idx}
              style={{
                fontWeight: 'bold',
                fontSize: '18px',
                marginTop: '1.5em',
                marginBottom: '0.5em',
              }}
            >
              {stripOuterQuotes(trimmed)}
            </p>
          );
        }

        // For normal paragraphs, check if outer quotes exist
        const hasOuterQuotes = trimmed.startsWith('"') && trimmed.endsWith('"');
        const cleanedText = stripOuterQuotes(trimmed);

        return (
          <p
            key={idx}
            style={{
              marginBottom: '1em',
              whiteSpace: 'pre-wrap',
              fontWeight: hasOuterQuotes ? 'bold' : 'normal',
            }}
          >
            {formatInlineCode(cleanedText)}
          </p>
        );
      })}
    </div>
  );
};

export default FormattedText;
