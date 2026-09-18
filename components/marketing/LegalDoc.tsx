import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { business } from "@/lib/content/business";
import type { LegalBlock, LegalDocument, ProseBlock } from "@/lib/content/legal";
import styles from "./LegalDoc.module.css";

// The two inline forms legal.ts allows: **strong** and [text](href).
const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

function inline(text: string): ReactNode {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    const link = LINK.exec(part);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/") ? (
        <Link key={i} href={href}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href}>
          {label}
        </a>
      );
    }
    return part;
  });
}

function Prose({ block }: { block: ProseBlock }) {
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item, i) => (
          <li key={i}>{inline(item)}</li>
        ))}
      </ul>
    );
  }
  return <p>{inline(block.text)}</p>;
}

function Contact() {
  const { legalName, address, phone, email } = business;
  return (
    <p>
      <strong>{legalName}</strong>
      <br />
      {address.line}
      <br />
      Phone: <a href={`tel:${phone.e164}`}>{phone.display}</a>
      <br />
      Email: <a href={`mailto:${email}`}>{email}</a>
    </p>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "callout":
      return (
        <div className={cx("legal-callout", styles.callout)}>
          {block.label && <span className={cx("value", styles.calloutLabel)}>{block.label}</span>}
          {block.blocks.map((b, i) => (
            <Prose key={i} block={b} />
          ))}
        </div>
      );
    case "contact":
      return <Contact />;
    default:
      return <Prose block={block} />;
  }
}

/** Legal page body (MASTER §10.8). The page supplies metadata; the footer follows — no CTA band. */
export function LegalDoc({ doc }: { doc: LegalDocument }) {
  return (
    <article className={cx("section", styles.doc)}>
      <div className={cx("ledger-bg", styles.ledger)} aria-hidden="true" />
      <div className={cx("container-tight", styles.inner)}>
        <header className={styles.header}>
          <h1 className="h1">{doc.title}</h1>
          <p className="meta">
            Last updated <time dateTime={doc.updated}>{doc.updated}</time>
          </p>
        </header>

        <div className={cx("legal-prose", styles.prose)}>
          {doc.intro.map((b, i) => (
            <Prose key={i} block={b} />
          ))}
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className={styles.section}>
              <h2 className={cx("h4", styles.heading)}>
                {i + 1}. {s.heading}
              </h2>
              {s.blocks.map((b, j) => (
                <Block key={j} block={b} />
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
