import type { PDFDocument, PDFForm, PDFFont } from 'pdf-lib';

export type Filler = (form: PDFForm, doc: PDFDocument, text: (s: string) => string, font: PDFFont) => void | Promise<void>;

/**
 * Loads an official form from /public/forms, lets `fill` write the answers, and returns the PDF.
 * Unpaid previews get a PREVIEW watermark on every page and are flattened; paid copies stay editable.
 * pdf-lib is loaded on demand so it only downloads on the form pages, when someone previews.
 */
export async function fillOfficialForm(url: string, fill: Filler, paid: boolean, opts: { flattenPaid?: boolean } = {}): Promise<Blob> {
  const { PDFDocument, StandardFonts, rgb, degrees } = await import('pdf-lib');
  const bytes = await fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Could not load ${url}`);
    return r.arrayBuffer();
  });
  const doc = await PDFDocument.load(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const form = doc.getForm();
  await fill(form, doc, (s) => toWinAnsi(s, font), font);
  form.updateFieldAppearances(font);

  if (!paid) {
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    for (const page of doc.getPages()) {
      const { width, height } = page.getSize();
      page.drawText('PREVIEW', {
        x: width / 2 - 190, y: height / 2 - 150, size: 110, font: bold,
        color: rgb(0.8, 0, 0), opacity: 0.18, rotate: degrees(45),
      });
    }
  }
  if (!paid || opts.flattenPaid) form.flatten();
  const out = await doc.save();
  return new Blob([out as BlobPart], { type: 'application/pdf' });
}

/** The standard PDF font can't draw every character. Strip accents it can't encode, drop the rest. */
export function toWinAnsi(s: string, font: PDFFont): string {
  let out = '';
  for (const ch of s) {
    if (canEncode(font, ch)) out += ch;
    else {
      const base = ch.normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
      out += base && [...base].every((c) => canEncode(font, c)) ? base : '';
    }
  }
  return out;
}

function canEncode(font: PDFFont, ch: string) {
  if (ch === '\n') return true;
  try {
    font.encodeText(ch);
    return true;
  } catch {
    return false;
  }
}

/** Postcode comb boxes hold exactly 7 characters with no space. */
export const postcodeBoxes = (p: string) => p.replace(/\s+/g, '').toUpperCase().slice(0, 7);

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

type Row = { line: string; end: boolean }; // end = last line of a paragraph

/** Wraps text to `width` points, keeping the text's own line breaks. */
export function wrapText(text: string, font: PDFFont, size: number, width: number): Row[] {
  const rows: Row[] = [];
  for (const para of text.split('\n')) {
    let line = '';
    for (const word of para.split(/ +/)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= width) {
        line = next;
        continue;
      }
      if (line) rows.push({ line, end: false });
      line = word;
      // a single word wider than the box is hard-broken
      while (font.widthOfTextAtSize(line, size) > width) {
        let i = line.length - 1;
        while (i > 1 && font.widthOfTextAtSize(line.slice(0, i), size) > width) i--;
        rows.push({ line: line.slice(0, i), end: false });
        line = line.slice(i);
      }
    }
    rows.push({ line, end: true });
  }
  return rows;
}

const unwrap = (rows: Row[]) => rows.map((r) => r.line + (r.end ? '\n' : ' ')).join('').trimEnd();

/** Line height pdf-lib uses when drawing multiline fields. */
const lineHeight = (font: PDFFont, size: number) => font.heightAtSize(size) * 1.2;

/**
 * Fills a multiline text field with as much of `text` as fits at `size` points (pre-wrapped, so
 * pdf-lib won't re-wrap it) and returns the text that didn't fit, with its paragraph breaks.
 */
export function fillMultiline(form: PDFForm, name: string, text: string, font: PDFFont, size: number): string {
  const field = form.getTextField(name);
  const { width, height } = field.acroField.getWidgets()[0].getRectangle();
  const rows = wrapText(text, font, size, width - 8);
  const capacity = Math.max(0, Math.floor((height - 6) / lineHeight(font, size)) - 1);
  field.enableMultiline();
  field.setFontSize(size);
  field.setText(rows.slice(0, capacity).map((r) => r.line).join('\n'));
  return unwrap(rows.slice(capacity));
}

/** Adds plain A4 continuation pages for text that didn't fit the form, each with a signature line. */
export function appendContinuationPages(doc: PDFDocument, text: string, font: PDFFont, opts: { title: string; signature: string; date: string }) {
  const size = 10;
  const [w, h, margin] = [595.28, 841.89, 50];
  const rows = wrapText(text, font, size, w - margin * 2);
  const perPage = Math.floor((h - margin * 2 - 80) / lineHeight(font, size));
  for (let start = 0, n = 1; start < rows.length; start += perPage, n++) {
    const page = doc.addPage([w, h]);
    page.drawText(`${opts.title} (continuation ${n})`, { x: margin, y: h - margin, size: 12, font });
    rows.slice(start, start + perPage).forEach((r, i) =>
      page.drawText(r.line, { x: margin, y: h - margin - 30 - i * lineHeight(font, size), size, font }));
    page.drawText(`Signed: ${opts.signature || '______________________________'}     Date: ${opts.date}`, { x: margin, y: margin, size: 11, font });
  }
}

// Characters the standard PDF fonts (WinAnsi encoding) can print; anything else would be dropped or garbled.
const NOT_WIN_ANSI = /[^\n\r\t\x20-\x7E\xA0-\xFF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/gu;

/** Distinct characters in `text` that the PDF can't print, e.g. "Ł" in "Łukasz". */
export const unprintableChars = (text: string) => [...new Set(text.match(NOT_WIN_ANSI) ?? [])];

/** One validation problem if any string inside `value` (an object of answers) has unprintable characters. */
export function unprintableProblem(value: unknown): string[] {
  const bad = new Set<string>();
  const walk = (v: unknown) => {
    if (typeof v === 'string') unprintableChars(v).forEach((c) => bad.add(c));
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(value);
  return bad.size
    ? [`These characters can't be printed on the form: ${[...bad].join(' ')}. Please use the nearest plain letter (for example L for Ł), exactly as it appears on the tenancy agreement.`]
    : [];
}
