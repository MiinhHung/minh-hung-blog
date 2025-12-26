export default function SectionServer({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="card glass" style={{ margin: "26px 0" }}>
      <div className="section">
        <div className="h2">{title}</div>
        {children}
      </div>
    </section>
  );
}