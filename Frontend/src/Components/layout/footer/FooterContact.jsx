import {
  contactInfo,
  socialLinks,
} from "../../../constants";

const headingClass =
  "mb-5 text-xl font-semibold text-white";

export const FooterContact = () => {
  return (
    <div className=" ml-24  px-6 w-full">
      <h3 className={`${headingClass} text-nowrap`}>
        Contact Information
      </h3>

      <ul className="space-y-4">
        {contactInfo.map(
          ({ id, icon, value }) => (
            <li
              key={id}
              className="flex items-center gap-3"
            >
              <i
                className={`${icon} text-amber-400`}
              ></i>

              <span>{value}</span>
            </li>
          )
        )}
      </ul>

      <h4 className="mt-8 mb-4 text-lg font-semibold text-white">
        Follow Us
      </h4>

      <div className="flex gap-4">
        {socialLinks.map(
          ({ id, icon, link, name }) => (
            <a
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 transition-all duration-300 hover:bg-blue-200 hover:text-slate-900"
            >
              <i className={`${icon} text-3xl text-blue-500 flex gap-12`}></i>
            </a>
          )
        )}
      </div>
    </div>
  );
};