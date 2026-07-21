import {
  FooterBrand,
  FooterLinks,
  FooterContact,
  FooterBottom,
} from ".";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          <FooterBrand />

          <FooterLinks />

          <FooterContact />
        </div>

        <FooterBottom />
      </div>
    </footer>
  );
};