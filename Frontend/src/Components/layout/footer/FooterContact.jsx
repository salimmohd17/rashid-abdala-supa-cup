import {
  contactInfo,
  socialLinks,
} from "../../../constants";

const headingClass =
  "mb-5 text-lg font-bold text-white";

export const FooterContact = () => {
  return (
    <div>
      <h3 className={headingClass}>
        Contact Information
      </h3>

      <ul className="space-y-4">
        {contactInfo.map(({ id, icon: Icon, value }) => (
          <li
            key={id}
            className="flex items-center gap-3 text-slate-300"
          >
            <Icon className="text-lg text-amber-400" />

            <span>{value}</span>
          </li>
        ))}
      </ul>

      <h4 className="mt-8 mb-4 text-lg font-bold text-white">
        Follow Us
      </h4>

      <div className="flex gap-3">
        {socialLinks.map(
          ({ id, icon: Icon, link, name }) => (
            <a
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:text-white"
            >
              <Icon className="text-lg" />
            </a>
          )
        )}
      </div>
    </div>
  );
};