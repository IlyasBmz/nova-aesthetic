import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <section className={cn("border-b border-hairline bg-blush-soft/40 py-20 lg:py-28", className)}>
      <Container
        className={cn(
          "flex flex-col gap-5",
          align === "center" ? "items-center text-center" : "items-start"
        )}
      >
        <Reveal className={cn("flex flex-col gap-5", align === "center" && "items-center")}>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1
            className={cn(
              "max-w-3xl text-balance-pretty font-serif text-5xl leading-[1.08] text-ink sm:text-6xl",
              "[&_em]:italic [&_em]:text-rose-deep"
            )}
          >
            {title}
          </h1>
          {description ? (
            <p className={cn("max-w-xl text-base leading-relaxed text-taupe", align === "center" && "mx-auto")}>
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
