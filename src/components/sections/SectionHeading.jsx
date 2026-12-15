export default function SectionHeading({ kicker, title, description, light = false }) {
  return (
    <div className={`section-heading reveal ${light ? 'heading-light' : ''}`}>
      <p className="eyebrow"><span /> {kicker}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
