// Komponen siap pakai untuk section seperti Pengalaman Kerja / Pendidikan.
// items: [{ title, subtitle, period, description }]
const Timeline = ({ title, items }) => (
  <div className="max-w-3xl mx-auto px-6 pt-24 pb-16">
    <h1 className="text-4xl font-bold text-center mb-10">{title}</h1>
    <ol className="relative border-l-2 border-violet-500 space-y-8 ml-3">
      {items.map((item) => (
        <li key={`${item.title}-${item.period}`} className="pl-6 relative text-left">
          <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-violet-400" />
          <p className="text-sm text-violet-300">{item.period}</p>
          <h3 className="text-xl font-bold">{item.title}</h3>
          {item.subtitle && <p className="text-gray-300">{item.subtitle}</p>}
          {item.description && <p className="mt-2 text-sm text-gray-300">{item.description}</p>}
        </li>
      ))}
    </ol>
  </div>
);

export default Timeline;
