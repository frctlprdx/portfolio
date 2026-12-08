import { contact } from "../data/profile";

// Halaman penutup: pernyataan besar, email, lalu daftar link.
const ContactSection = () => (
  <div className="flex min-h-[70vh] flex-col justify-between gap-16">
    <div>
      <h2 className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.95] tracking-tight">
        {contact.heading[0]} <span className="italic text-accent">{contact.heading[1]}</span>
        <br />
        {contact.heading[2]}
      </h2>
      <a
        href={`mailto:${contact.email}`}
        className="link-line mt-10 inline-block break-all font-display text-3xl sm:text-5xl md:text-6xl"
      >
        {contact.email}
      </a>
    </div>

    <div>
      <ul className="border-b border-line">
        {contact.socials.map((s) => (
          <li key={s.label} className="border-t border-line">
            <a
              href={s.href}
              className="group grid gap-1 py-4 sm:grid-cols-12 sm:gap-8"
              {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <span className="label sm:col-span-3">{s.label}</span>
              <span className="link-line min-w-0 break-all font-mono text-sm sm:col-span-8">{s.value}</span>
              <span aria-hidden="true" className="hidden text-right transition-transform group-hover:translate-x-1 sm:col-span-1 sm:block">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="label mt-6">{contact.copyright}</p>
    </div>
  </div>
);

export default ContactSection;
