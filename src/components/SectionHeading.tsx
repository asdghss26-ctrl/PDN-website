import type { ReactNode } from "react";

interface Props {
  label: string;
  title: string;
  line?: string;
  action?: ReactNode;
  id?: string;
}

/** One heading pattern for every section: small label, heading, one short line, optional action. */
export function SectionHeading({ label, title, line, action, id }: Props) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
        <p className="section-label">{label}</p>
        <h2 id={id} className="section-title mt-2">
          {title}
        </h2>
        {line && <p className="section-line">{line}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
