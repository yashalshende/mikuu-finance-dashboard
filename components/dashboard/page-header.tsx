import { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description: string;
  aside?: ReactNode;
};

export function PageHeader({ title, description, aside }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-[2rem] border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/75">
          Mikuu finance
        </p>
        <h1 className="font-heading text-3xl tracking-tight text-foreground">{title}</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
