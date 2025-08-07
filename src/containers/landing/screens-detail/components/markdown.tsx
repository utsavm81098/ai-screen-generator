import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import React from 'react';

interface MarkdownProps {
  detail?: string;
}

const Markdown = ({ detail }: MarkdownProps) => {
  return (
    <ReactMarkdown
      components={{
        ul: (props: React.ComponentProps<'ul'>) => (
          <ul
            style={{
              paddingLeft: '1.5rem',
              marginBottom: '1rem',
            }}
            {...props}
          />
        ),
        ol: (props: React.ComponentProps<'ol'>) => (
          <ol
            style={{
              paddingLeft: '1.5rem',
              marginBottom: '1rem',
            }}
            {...props}
          />
        ),
        li: (props: React.ComponentProps<'li'>) => (
          <li style={{ marginBottom: '0.5rem' }} {...props} />
        ),
        table: (props: React.ComponentProps<'table'>) => (
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              marginBottom: '1rem',
            }}
            {...props}
          />
        ),
        thead: (props: React.ComponentProps<'thead'>) => (
          <thead
            style={{
              backgroundColor: '#f3f4f6', // light gray
            }}
            {...props}
          />
        ),
        th: (props: React.ComponentProps<'th'>) => (
          <th
            style={{
              border: '1px solid #d1d5db', // gray border
              padding: '0.5rem',
              textAlign: 'left',
            }}
            {...props}
          />
        ),
        td: (props: React.ComponentProps<'td'>) => (
          <td
            style={{
              border: '1px solid #e5e7eb',
              padding: '0.5rem',
            }}
            {...props}
          />
        ),
        tr: (props: React.ComponentProps<'tr'>) => (
          <tr
            style={{
              borderBottom: '1px solid #e5e7eb',
            }}
            {...props}
          />
        ),
      }}
      remarkPlugins={[remarkGfm]}
    >
      {detail ? detail?.trim() : ''}
    </ReactMarkdown>
  );
};

export default Markdown;
