export function SectionHeading({
  id,
  number,
  label,
  title,
  description,
}: {
  id?: string;
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="section-number">{number}</span> / {label}
        </p>
        <h1 id={id}>{title}</h1>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
