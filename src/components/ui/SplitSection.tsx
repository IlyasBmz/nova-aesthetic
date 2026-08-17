import { Container } from "@/components/ui/Container";
import { ClinicImage } from "@/components/ui/ClinicImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types/content";

export function SplitSection({
  eyebrow,
  title,
  description,
  image,
  reverse = false,
  tint = false,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  image: ImageAsset;
  reverse?: boolean;
  tint?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn("border-b border-hairline py-16 lg:py-20", tint && "bg-blush-soft/40")}>
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal
          className={cn(
            "img-zoom relative order-1 h-[340px] overflow-hidden lg:h-[460px]",
            reverse ? "lg:order-2" : "lg:order-1"
          )}
        >
          <ClinicImage
            image={image}
            width={800}
            height={900}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-full w-full"
          />
        </Reveal>
        <Reveal
          delay={100}
          className={cn("order-2 flex flex-col gap-4", reverse ? "lg:order-1" : "lg:order-2")}
        >
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 className="font-serif text-3xl leading-[1.15] text-ink sm:text-4xl">{title}</h2>
          {description ? (
            <p className="max-w-lg text-base leading-relaxed text-taupe">{description}</p>
          ) : null}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
