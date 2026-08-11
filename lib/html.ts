import DOMPurify from "isomorphic-dompurify";

// Selaras dengan style .rich-text di globals.css
const ALLOWED_TAGS = [
  "p", "br", "hr",
  "strong", "b", "em", "i", "u", "s", "mark", "sup", "sub",
  "a", "ul", "ol", "li", "blockquote", "code", "pre",
  "h2", "h3", "h4", "span",
];

const ALLOWED_ATTR = ["href", "target", "rel", "class", "style"];

// Jaga-jaga kalau konten tersimpan dalam bentuk ter-escape: "&lt;p&gt;..."
function decodeIfEscaped(html: string): string {
  if (!/&lt;\/?[a-z]/i.test(html)) return html;
  return html
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&"); // paling akhir
}

export function sanitizeHtml(raw: string): string {
  return DOMPurify.sanitize(decodeIfEscaped(raw.trim()), {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}

export function isEmptyHtml(raw?: string | null): boolean {
  if (!raw) return true;
  const text = raw
    .replace(/<br\s*\/?>/gi, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/<[^>]*>/g, "")
    .trim();
  return text.length === 0;
}

DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName === "A" && node.getAttribute("href")?.startsWith("http")) {
    node.setAttribute("target", "_blank");
    node.setAttribute("rel", "noopener noreferrer");
  }
});