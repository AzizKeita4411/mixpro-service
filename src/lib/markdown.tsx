import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Mini-convertisseur Markdown → JSX pour les articles éditoriaux de
 * src/content/posts.ts. Il gère volontairement un sous-ensemble limité
 * et sûr (titres ## / ###, listes, citations, gras, code inline et liens) :
 * aucun HTML brut n’est injecté.
 */

const inlinePattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(inlinePattern).filter((part) => part.length > 0);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={key}>{part.slice(2, -2)}</strong>;
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (/^https?:\/\//i.test(href)) {
        return (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
      if (href.startsWith("/") || href.startsWith("#")) {
        return (
          <Link key={key} href={href}>
            {label}
          </Link>
        );
      }
      return <Fragment key={key}>{label}</Fragment>;
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return <code key={key}>{part.slice(1, -1)}</code>;
    }

    return <Fragment key={key}>{part}</Fragment>;
  });
}

export function renderMarkdown(markdown: string): ReactNode[] {
  const blocks = markdown
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n{2,}/);

  return blocks.map((rawBlock, blockIndex) => {
    const lines = rawBlock
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);
    const key = `block-${blockIndex}`;

    if (lines.length === 0) return null;

    if (lines[0].startsWith("### ")) {
      return <h3 key={key}>{renderInline(lines[0].slice(4), key)}</h3>;
    }

    if (lines[0].startsWith("## ")) {
      return <h2 key={key}>{renderInline(lines[0].slice(3), key)}</h2>;
    }

    if (lines.every((line) => line.startsWith("- "))) {
      return (
        <ul key={key}>
          {lines.map((line, index) => (
            <li key={`${key}-${index}`}>{renderInline(line.slice(2), `${key}-${index}`)}</li>
          ))}
        </ul>
      );
    }

    if (lines.every((line) => /^\d+[.)]\s+/.test(line))) {
      return (
        <ol key={key}>
          {lines.map((line, index) => (
            <li key={`${key}-${index}`}>
              {renderInline(line.replace(/^\d+[.)]\s+/, ""), `${key}-${index}`)}
            </li>
          ))}
        </ol>
      );
    }

    if (lines.every((line) => line.startsWith("> "))) {
      return (
        <blockquote key={key}>
          {lines.map((line, index) => (
            <Fragment key={`${key}-${index}`}>
              {index > 0 ? <br /> : null}
              {renderInline(line.slice(2), `${key}-${index}`)}
            </Fragment>
          ))}
        </blockquote>
      );
    }

    return <p key={key}>{renderInline(lines.join(" "), key)}</p>;
  });
}
