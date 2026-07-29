import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ConnectedDotsIllustration } from "@/components/illustrations/connected-dots";
import { ScanCornerIllustration } from "@/components/illustrations/scan-corner";

type Breadcrumb = { label: string; href?: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-primary py-16 text-white sm:py-20">
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-30"
        aria-hidden
      />
      <ConnectedDotsIllustration className="pointer-events-none absolute inset-0 h-full w-full text-white/40" />
      <ScanCornerIllustration className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 text-white/30" />
      <Container className="relative">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-white/60">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-accent">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/90">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-white/75">{description}</p>
        )}
      </Container>
    </section>
  );
}
