import { Fragment, type ReactNode } from "react";

/**
 * Renders text with *asterisk-wrapped* spans turned into <b> — the lightweight
 * emphasis convention used throughout the crop data (see lib/types GuideTip).
 */
export function emphasize(text: string): ReactNode {
  return text.split(/(\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <b key={i}>{part.slice(1, -1)}</b>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
