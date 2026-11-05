import { Fragment } from "react";
import { business } from "@/lib/content/business";

/** `text` with the sister shop's name turned into a link to its site (detailing cross-link). */
export function SiblingText({ text }: { text: string }) {
  const { name, url } = business.sibling;
  const parts = text.split(name);
  if (parts.length === 1) return <>{text}</>;
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={`${i}-${part}`}>
          {i > 0 ? (
            <a className="link-inline" href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ) : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}
