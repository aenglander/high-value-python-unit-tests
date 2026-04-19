// Deck slide components — React
// Every component uses the shared CSS classes in styles.css.

const { useState, useEffect } = React;

// ── Shared bits ────────────────────────────────────────────────────────────
function SlideMeta({ num, total, chapter }) {
  return (
    <div className="slide-meta">
      <span>{chapter}</span>
      <span><span className="dot">●</span>&nbsp; {String(num).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
    </div>
  );
}

function Footnote({ children }) {
  return <div className="footnote">{children}</div>;
}

// ── Code blocks with tiny syntax highlight ─────────────────────────────────
// We hand-roll a Python tokenizer good enough for our examples.
const PY_KEYWORDS = new Set([
  'def','class','return','if','elif','else','for','while','in','not','and','or',
  'import','from','as','with','try','except','finally','raise','pass','lambda',
  'yield','assert','is','None','True','False','self','cls','global','nonlocal'
]);
function hlPython(src) {
  const lines = src.split('\n');
  return lines.map((line, i) => {
    // comments
    let m = line.match(/^(\s*)(#.*)$/);
    if (m) return <div key={i}><span>{m[1]}</span><span className="c-com">{m[2]}</span></div>;
    // tokenize rough
    const parts = [];
    let rest = line;
    const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|#.*$|@[\w.]+|\b\d+(?:\.\d+)?\b|\b\w+\b|\s+|[^\s\w])/g;
    let match; let idx = 0; let keyIdx = 0;
    while ((match = re.exec(rest)) !== null) {
      const t = match[0];
      if (/^["']/.test(t)) parts.push(<span key={keyIdx++} className="c-str">{t}</span>);
      else if (/^#/.test(t)) parts.push(<span key={keyIdx++} className="c-com">{t}</span>);
      else if (/^@/.test(t)) parts.push(<span key={keyIdx++} className="c-dec">{t}</span>);
      else if (/^\d/.test(t)) parts.push(<span key={keyIdx++} className="c-num">{t}</span>);
      else if (PY_KEYWORDS.has(t)) {
        if (t === 'self' || t === 'cls') parts.push(<span key={keyIdx++} className="c-self">{t}</span>);
        else parts.push(<span key={keyIdx++} className="c-key">{t}</span>);
      }
      else parts.push(<span key={keyIdx++}>{t}</span>);
    }
    return <div key={i}>{parts.length ? parts : '\u00A0'}</div>;
  });
}

function Code({ children, light }) {
  return <pre className={"code" + (light ? " light" : "")}>{hlPython(children)}</pre>;
}

function CodeHeader({ tag, kind, title }) {
  return (
    <div className="code-header">
      {tag && <span className={"tag " + (kind || "neut")}>{tag}</span>}
      <span>{title}</span>
    </div>
  );
}

// ── Slide shells ───────────────────────────────────────────────────────────
function Slide({ children, className = "", label }) {
  return <section data-label={label} className={className}>{children}</section>;
}

function Frame({ children }) {
  return <div className="frame">{children}</div>;
}

// Export to window
Object.assign(window, {
  Slide, Frame, SlideMeta, Footnote, Code, CodeHeader
});
