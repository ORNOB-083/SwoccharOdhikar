export default function PageHeader({ title, description }) {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-3xl text-lg text-pretty text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
