export function AdminHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-maroon-dark">
        {title}
      </h1>
      {subtitle && <p className="mt-1 text-sm text-maroon-dark/60">{subtitle}</p>}
    </div>
  );
}
