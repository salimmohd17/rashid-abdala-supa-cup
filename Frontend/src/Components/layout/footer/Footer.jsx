import {
  FooterBrand,
  FooterLinks,
  FooterContact,
  FooterBottom,
} from ".";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-gray-300">
      <div className="mx-auto min-w-full px-6 py-4">
        <div className="grid grid-cols-2 gap-26  px-6 md:grid-cols-2 lg:grid-cols-4">
          <FooterBrand />
          <FooterLinks />
          <FooterContact />
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
};