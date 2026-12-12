'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  set,
  unset,
  ObjectInputProps,
  NumberInputProps,
  useFormValue,
} from 'sanity';

type SupportedStudioLang = 'en' | 'de' | 'fr' | 'pl';

const STUDIO_LANGS: ReadonlyArray<{ key: SupportedStudioLang; label: string }> = [
  { key: 'en', label: '🇬🇧 EN' },
  { key: 'de', label: '🇩🇪 DE' },
  { key: 'fr', label: '🇫🇷 FR' },
  { key: 'pl', label: '🇵🇱 PL' },
];

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House Diving Center';
const GEO_LOCATION = 'Long Beach Resort, Hurghada, Red Sea, Egypt';

const BULLET_PREFIX_RE = /^(?:[•\-*▪▸])\s+/;
const NUMBER_PREFIX_RE = /^\d+[.)]\s+/;
const ANY_PREFIX_RE = /^(?:\s*)(?:[•\-*▪▸]|\d+[.)]|###|##)\s+/;
const COLON_LABEL_RE = /^([^:\n]{2,45}:)(\s+.+)$/;
const LINE_COLON_RE = /^[^:\n]{2,45}:\s+.+/;
const SHORT_HEADING_RE = /^[^.,;!؟?\n]{4,65}$/;

function createKey(prefix: string, index: number): string {
  const rand = Math.random().toString(36).slice(2, 7);
  return `${prefix}_${index}_${rand}`;
}

function stripBoldMarkers(raw: string): string {
  return raw.replaceAll('**', '');
}

function copyToClipboardSafe(text: string): void {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch((err) => {
      console.error('Clipboard copy failed:', err);
    });
  }
}

function blocksToEditableText(blocks: unknown): string {
  if (!blocks) return '';
  if (typeof blocks === 'string') return blocks;
  if (!Array.isArray(blocks)) return '';

  return blocks
    .map((block: any) => {
      if (block?._type !== 'block' || !Array.isArray(block.children)) return '';
      const text = block.children
        .map((c: any) => {
          const chunk = c?.text || '';
          if (Array.isArray(c?.marks) && c.marks.includes('strong') && chunk.trim()) {
            return `**${chunk}**`;
          }
          return chunk;
        })
        .join('');

      if (block.listItem === 'bullet') return `• ${text}`;
      if (block.listItem === 'number') return `1. ${text}`;
      if (block.style === 'h2') return `## ${text}`;
      if (block.style === 'h3') return `### ${text}`;
      return text;
    })
    .join('\n');
}

function parseSpansWithBold(text: string, uniqueKey: string): any[] {
  if (text.includes('**')) {
    const parts = text.split(/(\*\*[^*\n]+\*\*)/g).filter(Boolean);
    return parts.map((part, i) => {
      const isStrong = part.startsWith('**') && part.endsWith('**') && part.length > 4;
      return {
        _type: 'span',
        _key: `s_${uniqueKey}_${i}`,
        text: isStrong ? part.slice(2, -2) : part,
        marks: isStrong ? ['strong'] : [],
      };
    });
  }

  const colonMatch = COLON_LABEL_RE.exec(text);
  if (colonMatch) {
    return [
      {
        _type: 'span',
        _key: `s_${uniqueKey}_b`,
        text: colonMatch[1],
        marks: ['strong'],
      },
      {
        _type: 'span',
        _key: `s_${uniqueKey}_n`,
        text: colonMatch[2],
        marks: [],
      },
    ];
  }

  return [
    {
      _type: 'span',
      _key: `s_${uniqueKey}_0`,
      text,
      marks: [],
    },
  ];
}

function editableTextToBlocks(text: string, langPrefix = 'blk'): any[] {
  if (!text.trim()) return [];
  const lines = text.split('\n');

  return lines
    .map((rawLine, idx) => {
      if (!rawLine.trim()) return null;

      const trimmedStart = rawLine.trimStart();
      const uniqueKey = createKey(langPrefix, idx);
      let style = 'normal';
      let listItem: string | undefined;
      let cleanText = rawLine;

      if (BULLET_PREFIX_RE.test(trimmedStart)) {
        listItem = 'bullet';
        cleanText = trimmedStart.replace(BULLET_PREFIX_RE, '');
      } else if (NUMBER_PREFIX_RE.test(trimmedStart)) {
        listItem = 'number';
        cleanText = trimmedStart.replace(NUMBER_PREFIX_RE, '');
      } else if (trimmedStart.startsWith('### ')) {
        style = 'h3';
        cleanText = trimmedStart.slice(4);
      } else if (trimmedStart.startsWith('## ')) {
        style = 'h2';
        cleanText = trimmedStart.slice(3);
      }

      return {
        _type: 'block',
        _key: `b_${uniqueKey}`,
        style,
        markDefs: [],
        ...(listItem ? { listItem, level: 1 } : {}),
        children: parseSpansWithBold(cleanText, uniqueKey),
      };
    })
    .filter(Boolean);
}

function normalizeLineForBlockEditor(rawLine: string): string {
  const line = rawLine.trim();
  if (!line) return '';
  if (ANY_PREFIX_RE.test(line)) {
    return line.replace(/^[•\-*▪▸]\s+/, '• ');
  }
  const plainNoBold = stripBoldMarkers(line);
  if (LINE_COLON_RE.test(plainNoBold)) {
    return `• ${plainNoBold}`;
  }
  if (SHORT_HEADING_RE.test(plainNoBold)) {
    return `### ${plainNoBold}`;
  }
  return line;
}

function formatPastedContent(htmlData: string, plainData: string): string {
  if (typeof window !== 'undefined' && htmlData && /<(?:li|h[1-6]|strong|b|ul|ol|p)\b/i.test(htmlData)) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlData, 'text/html');

    const walk = (node: Node): string => {
      if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent || '';
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return '';

      const el = node as HTMLElement;
      const tag = el.tagName.toLowerCase();
      const childrenText = Array.from(el.childNodes).map(walk).join('');

      if (!childrenText.trim()) return tag === 'br' ? '\n' : '';

      if (tag === 'h1' || tag === 'h2') return `\n## ${childrenText.trim()}\n`;
      if (tag === 'h3' || tag === 'h4' || tag === 'h5') return `\n### ${childrenText.trim()}\n`;
      if (tag === 'li') {
        const cleanLi = childrenText.replaceAll('\n', ' ').trim();
        const isOrdered = el.parentElement?.tagName.toLowerCase() === 'ol';
        return isOrdered ? `\n1. ${cleanLi}\n` : `\n• ${cleanLi}\n`;
      }
      if (tag === 'strong' || tag === 'b') {
        return `**${childrenText.trim()}**`;
      }
      if (['p', 'div', 'section', 'ul', 'ol'].includes(tag)) {
        return `\n${childrenText.trim()}\n`;
      }
      if (tag === 'br') return '\n';

      return childrenText;
    };

    return walk(doc.body)
      .split('\n')
      .map(normalizeLineForBlockEditor)
      .filter(Boolean)
      .join('\n');
  }

  if (plainData) {
    return plainData
      .split('\n')
      .map(normalizeLineForBlockEditor)
      .filter(Boolean)
      .join('\n');
  }

  return '';
}

function renderPreviewLine(line: string, lineKey: string): React.ReactNode {
  const trimmed = line.trim();
  if (!trimmed) {
    return <div key={lineKey} style={{ height: 6 }} />;
  }
  if (trimmed.startsWith('## ')) {
    return (
      <div
        key={lineKey}
        style={{
          fontSize: 18,
          fontWeight: 800,
          color: '#ffffff',
          marginTop: 6,
          borderBottom: '1px solid #1e293b',
          paddingBottom: 4,
        }}
      >
        {trimmed.slice(3)}
      </div>
    );
  }
  if (trimmed.startsWith('### ')) {
    return (
      <div
        key={lineKey}
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: '#38bdf8',
          marginTop: 6,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ width: 4, height: 16, background: '#06b6d4', borderRadius: 4, display: 'inline-block' }} />
        <span>{trimmed.slice(4)}</span>
      </div>
    );
  }
  if (BULLET_PREFIX_RE.test(trimmed)) {
    const clean = stripBoldMarkers(trimmed.replace(BULLET_PREFIX_RE, ''));
    const colonIdx = clean.indexOf(':');
    return (
      <div key={lineKey} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, paddingLeft: 6 }}>
        <span style={{ color: '#38bdf8', fontWeight: 900 }}>•</span>
        <span>
          {colonIdx > 0 && colonIdx < 45 ? (
            <>
              <strong style={{ color: '#ffffff' }}>{clean.slice(0, colonIdx + 1)}</strong>
              {clean.slice(colonIdx + 1)}
            </>
          ) : (
            clean
          )}
        </span>
      </div>
    );
  }
  if (NUMBER_PREFIX_RE.test(trimmed)) {
    return (
      <div key={lineKey} style={{ paddingLeft: 6, color: '#e2e8f0' }}>
        {stripBoldMarkers(trimmed)}
      </div>
    );
  }
  return <div key={lineKey}>{stripBoldMarkers(trimmed)}</div>;
}

// ==========================================
// 1. مكون AutoTranslate Pro
// ==========================================
export function AutoTranslateInput(props: ObjectInputProps) {
  const { value = {}, onChange, schemaType } = props;
  const [activeLang, setActiveLang] = useState<SupportedStudioLang>('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const isBlockArray = schemaType.fields.some(
    (f) => f.name === 'en' && f.type.name === 'array'
  );

  const [localTexts, setLocalTexts] = useState<Record<SupportedStudioLang, string>>(() => ({
    en: isBlockArray ? blocksToEditableText((value as any)?.en) : ((value as any)?.en || ''),
    de: isBlockArray ? blocksToEditableText((value as any)?.de) : ((value as any)?.de || ''),
    fr: isBlockArray ? blocksToEditableText((value as any)?.fr) : ((value as any)?.fr || ''),
    pl: isBlockArray ? blocksToEditableText((value as any)?.pl) : ((value as any)?.pl || ''),
  }));

  useEffect(() => {
    setLocalTexts((prev) => {
      const next = { ...prev };
      let changed = false;
      for (const langItem of STUDIO_LANGS) {
        const lang = langItem.key;
        const dbVal = (value as any)?.[lang];
        const dbStr = isBlockArray ? blocksToEditableText(dbVal) : (dbVal || '');
        if (!prev[lang] && dbStr) {
          next[lang] = dbStr;
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [value, isBlockArray]);

  const currentText = localTexts[activeLang] ?? '';

  const syncToSanity = (newText: string, lang: SupportedStudioLang) => {
    if (!newText.trim()) {
      onChange(unset([lang]));
      return;
    }
    if (isBlockArray) {
      const blocks = editableTextToBlocks(newText, lang);
      onChange(set(blocks, [lang]));
    } else {
      onChange(set(newText, [lang]));
    }
  };

  const handleLocalChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setLocalTexts((prev) => ({ ...prev, [activeLang]: newText }));
    syncToSanity(newText, activeLang);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    if (!isBlockArray) return;

    const htmlData = e.clipboardData.getData('text/html');
    const plainData = e.clipboardData.getData('text/plain');
    const formattedPaste = formatPastedContent(htmlData, plainData);

    if (formattedPaste) {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart ?? currentText.length;
      const end = el.selectionEnd ?? currentText.length;

      const before = currentText.slice(0, start);
      const after = currentText.slice(end);
      const prefixNewline = before.length > 0 && !before.endsWith('\n') ? '\n' : '';
      const suffixNewline = after.length > 0 && !after.startsWith('\n') ? '\n' : '';

      const newText = `${before}${prefixNewline}${formattedPaste}${suffixNewline}${after}`;
      setLocalTexts((prev) => ({ ...prev, [activeLang]: newText }));
      syncToSanity(newText, activeLang);
    }
  };

  const insertAtCurrentLine = (prefix: string) => {
    const el = textareaRef.current;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;

    const lineStart = currentText.lastIndexOf('\n', start - 1) + 1;
    const lineEndIdx = currentText.indexOf('\n', end);
    const lineEnd = lineEndIdx === -1 ? currentText.length : lineEndIdx;

    const selectedLines = currentText.slice(lineStart, lineEnd).split('\n');
    const modifiedLines = selectedLines.map((line, i) => {
      const cleanLine = line.replace(ANY_PREFIX_RE, '');
      if (prefix === '1. ') return `${i + 1}. ${cleanLine}`;
      return `${prefix}${cleanLine}`;
    });

    const newText = `${currentText.slice(0, lineStart)}${modifiedLines.join('\n')}${currentText.slice(lineEnd)}`;
    setLocalTexts((prev) => ({ ...prev, [activeLang]: newText }));
    syncToSanity(newText, activeLang);

    setTimeout(() => {
      el.focus();
    }, 10);
  };

  const makeSelectionBold = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = currentText.slice(start, end);
    const wrapped = selected ? `**${selected}**` : '**نص عريض**';

    const newText = `${currentText.slice(0, start)}${wrapped}${currentText.slice(end)}`;
    setLocalTexts((prev) => ({ ...prev, [activeLang]: newText }));
    syncToSanity(newText, activeLang);
    setTimeout(() => el.focus(), 10);
  };

  const formatCopiedTextManual = () => {
    if (!currentText.trim()) return;
    const formatted = formatPastedContent('', currentText);
    setLocalTexts((prev) => ({ ...prev, [activeLang]: formatted }));
    syncToSanity(formatted, activeLang);
  };

  const translateString = async (text: string, targetLang: string): Promise<string> => {
    if (!text.trim()) return '';
    const res = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`
    );
    const data = await res.json();
    return data[0]?.map((item: any[]) => item[0]).join('') || text;
  };

  const triggerAutoTranslateAll = async () => {
    const enText = localTexts.en || '';
    if (!enText.trim()) {
      alert('اكتب النص الإنجليزي (EN) الأول قبل الترجمة.');
      return;
    }

    setIsTranslating(true);
    try {
      const targetLangs: Array<'de' | 'fr' | 'pl'> = ['de', 'fr', 'pl'];
      const newLocal = { ...localTexts };

      for (const lang of targetLangs) {
        if (isBlockArray) {
          const lines = enText.split('\n');
          const translatedLines = await Promise.all(
            lines.map(async (line) => {
              const trimmed = line.trim();
              if (!trimmed) return '';

              let prefix = '';
              let contentToTranslate = trimmed;

              if (BULLET_PREFIX_RE.test(trimmed)) {
                prefix = '• ';
                contentToTranslate = trimmed.replace(BULLET_PREFIX_RE, '');
              } else if (NUMBER_PREFIX_RE.test(trimmed)) {
                const numMatch = NUMBER_PREFIX_RE.exec(trimmed);
                prefix = numMatch ? numMatch[0] : '1. ';
                contentToTranslate = trimmed.replace(NUMBER_PREFIX_RE, '');
              } else if (trimmed.startsWith('### ')) {
                prefix = '### ';
                contentToTranslate = trimmed.slice(4);
              } else if (trimmed.startsWith('## ')) {
                prefix = '## ';
                contentToTranslate = trimmed.slice(3);
              }

              const tr = await translateString(stripBoldMarkers(contentToTranslate), lang);
              return `${prefix}${tr}`;
            })
          );
          const joined = translatedLines.join('\n');
          newLocal[lang] = joined;
          onChange(set(editableTextToBlocks(joined, lang), [lang]));
        } else {
          const translated = await translateString(enText, lang);
          if (translated) {
            newLocal[lang] = translated;
            onChange(set(translated, [lang]));
          }
        }
      }
      setLocalTexts(newLocal);
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setIsTranslating(false);
    }
  };

  const formatButtons: Array<{ label: string; onClick: () => void; color: string }> = [
    { label: '• نقطة (Bullet)', onClick: () => insertAtCurrentLine('• '), color: '#38bdf8' },
    { label: '1. ترقيم (Number)', onClick: () => insertAtCurrentLine('1. '), color: '#38bdf8' },
    { label: 'عنوان كبير (H2)', onClick: () => insertAtCurrentLine('## '), color: '#e2e8f0' },
    { label: 'عنوان فرعي (H3)', onClick: () => insertAtCurrentLine('### '), color: '#cbd5e1' },
    { label: 'B خط عريض', onClick: makeSelectionBold, color: '#fbbf24' },
  ];

  return (
    <div
      data-seo-entity={BRAND_NAME}
      data-geo-location={GEO_LOCATION}
      style={{
        border: '1px solid #29303f',
        borderRadius: 8,
        background: '#15181f',
        padding: 16,
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #29303f',
          paddingBottom: 10,
          marginBottom: 10,
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {STUDIO_LANGS.map((l) => {
            const isFilled = Boolean(localTexts[l.key]?.trim());
            const isActive = activeLang === l.key;
            return (
              <button
                key={l.key}
                type="button"
                onClick={() => setActiveLang(l.key)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  background: isActive ? '#272d3b' : 'transparent',
                  color: isActive ? '#ffffff' : '#94a3b8',
                  border: isActive ? '1px solid #434e64' : '1px solid transparent',
                }}
              >
                <span>{l.label}</span>
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: isFilled ? (l.key === 'en' ? '#60a5fa' : '#34d399') : '#475569',
                  }}
                />
              </button>
            );
          })}
        </div>

        <span style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'monospace' }}>
          {currentText.length} chars
        </span>
      </div>

      {isBlockArray && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 10,
            flexWrap: 'wrap',
            background: '#0e1014',
            padding: '8px 10px',
            borderRadius: 6,
            border: '1px solid #29303f',
          }}
        >
          {formatButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={btn.onClick}
              style={{
                padding: '5px 10px',
                fontSize: 12,
                borderRadius: 4,
                background: '#1e293b',
                color: btn.color,
                border: '1px solid #334155',
                cursor: 'pointer',
                fontWeight: 700,
              }}
            >
              {btn.label}
            </button>
          ))}

          <button
            type="button"
            onClick={formatCopiedTextManual}
            style={{
              padding: '5px 12px',
              fontSize: 12,
              borderRadius: 4,
              background: '#065f46',
              color: '#34d399',
              border: '1px solid #059669',
              cursor: 'pointer',
              fontWeight: 700,
              marginLeft: 'auto',
            }}
          >
            🪄 تنسيق النص الحالي تلقائياً
          </button>
        </div>
      )}

      <textarea
        ref={textareaRef}
        rows={isBlockArray ? 16 : 4}
        value={currentText}
        onChange={handleLocalChange}
        onPaste={handlePaste}
        placeholder={
          isBlockArray
            ? 'اكتب براحتك أو الصق النص (Ctrl+V) وسيتم الحفاظ على النقاط والعناوين تلقائياً...'
            : `Enter content in ${activeLang.toUpperCase()}...`
        }
        style={{
          width: '100%',
          minHeight: isBlockArray ? '360px' : '95px',
          boxSizing: 'border-box',
          background: '#0e1014',
          border: '1px solid #334155',
          borderRadius: 8,
          padding: 16,
          color: '#ffffff',
          fontSize: 14,
          lineHeight: 1.75,
          outline: 'none',
          resize: 'vertical',
        }}
      />

      {isBlockArray && currentText.trim() && (
        <div
          style={{
            marginTop: 12,
            padding: 16,
            borderRadius: 8,
            background: '#0b1120',
            border: '1px solid #1e293b',
            maxHeight: 320,
            overflowY: 'auto',
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: '#38bdf8', marginBottom: 10, textTransform: 'uppercase' }}>
            👁️ معاينة شكل النص المنسق في الموقع (Live Website Preview):
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: '#cbd5e1', lineHeight: 1.6 }}>
            {currentText.split('\n').map((line, i) => renderPreviewLine(line, `preview_${i}_${line.slice(0, 12)}`))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, flexWrap: 'wrap', gap: 8 }}>
        <button
          type="button"
          onClick={triggerAutoTranslateAll}
          disabled={isTranslating}
          style={{
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            borderRadius: 6,
            background: 'rgba(37, 99, 235, 0.2)',
            color: '#60a5fa',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            cursor: isTranslating ? 'wait' : 'pointer',
          }}
        >
          {isTranslating ? '⏳ جاري الترجمة مع حفظ التنسيق...' : '✨ Auto-Translate to DE, FR, PL'}
        </button>

        <span style={{ fontSize: 12, color: '#34d399', fontWeight: 500 }}>
          ✓ اللصق المنسق والكتابة الحرة مفعلة
        </span>
      </div>
    </div>
  );
}

// ==========================================
// 2. مكون حاسبة العملات (Base Price & FX Engine)
// ==========================================
export function PriceFxInput(props: NumberInputProps) {
  const eur = Number(props.value) || 0;
  const usd = (eur * 1.08).toFixed(2);
  const egp = Math.round(eur * 53).toLocaleString();

  return (
    <div style={{ background: '#15181f', border: '1px solid #29303f', borderRadius: 8, padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: '1px solid #29303f' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>Base Price & Multi-Currency FX Engine</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Single source of truth in Euros (€) for {BRAND_NAME} ({GEO_LOCATION}).</div>
        </div>
        <span style={{ fontSize: 10, background: '#064e3b', color: '#34d399', border: '1px solid #065f46', padding: '2px 8px', borderRadius: 4, fontFamily: 'monospace' }}>
          FX Live Sync
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, alignItems: 'center' }}>
        <div style={{ background: '#ffffff', color: '#0f172a', padding: 10, borderRadius: 6 }}>
          <span style={{ display: 'block', fontSize: 11, color: '#0f172a', marginBottom: 4, fontWeight: 700 }}>Base Price (EUR €)</span>
          {props.renderDefault(props)}
        </div>

        <div style={{ padding: 12, background: '#0e1014', border: '1px solid #29303f', borderRadius: 6 }}>
          <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>USD Equivalent</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#34d399', marginTop: 2 }}>${usd}</div>
          <div style={{ fontSize: 10, color: '#64748b' }}>Rate: 1€ = $1.08</div>
        </div>

        <div style={{ padding: 12, background: '#0e1014', border: '1px solid #29303f', borderRadius: 6 }}>
          <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>Local Egyptian (EGP)</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#fbbf24', marginTop: 2 }}>{egp} E£</div>
          <div style={{ fontSize: 10, color: '#64748b' }}>Rate: 1€ = 53.00 EGP</div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. مكون إدارة سعة القارب والمقاعد (Capacity & Ops)
// ==========================================
export function CapacityOpsInput(props: ObjectInputProps) {
  const val = (props.value as { vessel?: string; maxCapacity?: number; bookedCapacity?: number; crewNotes?: string }) || {};
  const maxPax = val.maxCapacity || 20;
  const bookedPax = val.bookedCapacity || 0;
  const remaining = Math.max(0, maxPax - bookedPax);
  const percentage = Math.min(100, Math.round((bookedPax / Math.max(1, maxPax)) * 100));

  let statusText = `Available (${remaining} Seats)`;
  if (remaining <= 0) {
    statusText = 'Sold Out (0 Left)';
  } else if (remaining <= 4) {
    statusText = `Limited Seats (${remaining} Left!)`;
  }

  let statusColor = '#34d399';
  if (remaining <= 0) {
    statusColor = '#f59e0b';
  } else if (remaining <= 4) {
    statusColor = '#fbbf24';
  }

  return (
    <div style={{ background: '#15181f', border: '1px solid #29303f', borderRadius: 8, padding: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #29303f' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>🛥️ Boat Assignment & Live Seat Capacity</div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>Manage guest roster, vessel assignments, and real-time booking badges at {GEO_LOCATION}.</div>
        </div>
        <span style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 700, background: '#0e1014', color: statusColor, border: `1px solid ${statusColor}` }}>
          {statusText}
        </span>
      </div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>
          <span>Capacity Utilization</span>
          <strong style={{ color: '#ffffff', fontFamily: 'monospace' }}>
            {bookedPax} / {maxPax} Seats Booked ({percentage}%)
          </strong>
        </div>
        <div style={{ width: '100%', height: 10, background: '#0e1014', borderRadius: 999, overflow: 'hidden', border: '1px solid #29303f' }}>
          <div
            style={{
              width: `${percentage}%`,
              height: '100%',
              background: remaining <= 4 ? '#f59e0b' : '#10b981',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      <div style={{ background: '#ffffff', color: '#0f172a', padding: 14, borderRadius: 8 }}>
        {props.renderDefault(props)}
      </div>
    </div>
  );
}

// ==========================================
// 4. مكون روابط التسويق والواتساب (WhatsApp & UTM)
// ==========================================
export function WhatsAppMarketingInput(props: ObjectInputProps) {
  const val = (props.value as { utmSource?: string; whatsappPhone?: string; customMessage?: string }) || {};

  const docSlug = useFormValue(['slug', 'current']) as string | undefined;
  const docTitle = useFormValue(['pageTitle', 'en']) as string | undefined;
  const docPrice = useFormValue(['basePriceEur']) as number | undefined;

  const utmSource = val.utmSource || 'instagram_bio';
  const phone = val.whatsappPhone || '201273327311';

  const slugPath = docSlug ? `/${docSlug}` : '';
  const generatedUrl = `${SITE_URL}/en/services${slugPath}?utm_source=${utmSource}`;

  const defaultPreviewMsg = `Hello ${BRAND_NAME}! 🤿 I want to book ${docTitle || 'this adventure'}${docPrice ? ` (€${docPrice})` : ''} at ${GEO_LOCATION}. Please confirm current seat availability.`;

  return (
    <div style={{ background: '#15181f', border: '1px solid #29303f', borderRadius: 8, padding: 16, color: '#f1f5f9' }}>
      <div style={{ marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #29303f' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9' }}>💬 WhatsApp Direct Inquiry & UTM Link Generator</div>
        <div style={{ fontSize: 11, color: '#94a3b8' }}>Pre-fills customer WhatsApp chat and tracks marketing campaign conversions for {BRAND_NAME}.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 16 }}>
        <div style={{ background: '#0b141a', borderRadius: 12, padding: 14, border: '1px solid #222d34' }}>
          <div style={{ fontSize: 10, color: '#8696a0', textAlign: 'center', marginBottom: 8 }}>
            TODAY • WHATSAPP PREVIEW (+{phone})
          </div>
          <div style={{ background: '#005c4b', color: '#e9edef', borderRadius: 8, padding: 12, fontSize: 12, lineHeight: 1.5 }}>
            {val.customMessage || defaultPreviewMsg}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#cbd5e1' }}>Generated Trackable Campaign URL:</div>
          <div style={{ display: 'flex', background: '#0e1014', border: '1px solid #29303f', borderRadius: 6, overflow: 'hidden' }}>
            <input
              type="text"
              readOnly
              value={generatedUrl}
              aria-label="Generated Trackable Campaign URL"
              style={{ flex: 1, background: 'transparent', border: 'none', padding: '8px 10px', color: '#60a5fa', fontSize: 11, fontFamily: 'monospace' }}
            />
            <button
              type="button"
              onClick={() => copyToClipboardSafe(generatedUrl)}
              style={{ background: '#212632', color: '#ffffff', border: 'none', borderLeft: '1px solid #29303f', padding: '0 12px', fontSize: 11, cursor: 'pointer', fontWeight: 600 }}
            >
              Copy
            </button>
          </div>
          <div style={{ fontSize: 11, color: '#93c5fd', background: 'rgba(30, 58, 138, 0.25)', border: '1px solid rgba(30, 64, 175, 0.5)', padding: 8, borderRadius: 6 }}>
            💡 Just click Copy and paste it directly into your Instagram, Facebook, or Ads!
          </div>
        </div>
      </div>

      <div style={{ background: '#ffffff', color: '#0f172a', padding: 14, borderRadius: 8 }}>
        {props.renderDefault(props)}
      </div>
    </div>
  );
}
