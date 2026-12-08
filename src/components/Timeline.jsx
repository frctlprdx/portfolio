// Untuk section seperti Pengalaman Kerja / Pendidikan.
// items: [{ title, subtitle, period, description }]
const Timeline = ({ items }) => (
  <ol className="border-b border-line">
    {items.map((item) => (
      <li key={`${item.title}-${item.period}`} className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-8">
        <p className="label md:col-span-3">{item.period}</p>
        <div className="md:col-span-9">
          <h3 className="font-display text-3xl">{item.title}</h3>
          {item.subtitle && <p className="mt-1 text-muted">{item.subtitle}</p>}
          {item.description && <p className="mt-3 max-w-2xl leading-relaxed">{item.description}</p>}
        </div>
      </li>
    ))}
  </ol>
);

export default Timeline;
