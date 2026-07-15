import type { PropsWithChildren } from "react";
import { Container } from "./Container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  bordered?: boolean;
}

export function Section({
  id,
  className = "",
  containerClassName = "",
  bordered = false,
  children,
}: PropsWithChildren<SectionProps>) {
  return (
    <section
      id={id}
      className={`py-20 md:py-28 ${bordered ? "border-t border-border" : ""} ${className}`}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: PropsWithChildren) {
  return <p className="eyebrow mb-4">{children}</p>;
}
