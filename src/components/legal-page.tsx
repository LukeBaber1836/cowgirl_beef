import Link from "next/link";

type LegalPageProps = {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
};

export default function LegalPage({
  title,
  lastUpdated,
  children,
}: LegalPageProps) {
  return (
    <main className="bg-background text-primary">
      <article className="container mx-auto max-w-3xl px-6 py-16 md:py-24">
        <h1 className="text-5xl md:text-6xl font-serif pb-4">{title}</h1>
        <p className="text-lg border-b-1 border-primary pb-6 mb-10">
          Last updated: {lastUpdated}
        </p>
        <div className="space-y-8 text-lg md:text-xl leading-relaxed [&_h2]:text-3xl [&_h2]:font-serif [&_h2]:pb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:underline [&_a:hover]:text-secondary">
          {children}
        </div>
        <p className="pt-12">
          <Link href="/" className="underline hover:text-secondary">
            ← Back to Cowgirl Beef
          </Link>
        </p>
      </article>
    </main>
  );
}
