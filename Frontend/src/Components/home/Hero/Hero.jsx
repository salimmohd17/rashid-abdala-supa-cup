import { HeroContent, HeroImage, HeroSlider } from ".";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden">

      {/* Background Slideshow */}
      <HeroSlider />

      {/* Decorative Blurred Shapes */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-amber-500/20 blur-3xl" />

      <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />

      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-10">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">

            <HeroContent />

            <HeroImage />

          </div>
        </div>
      </div>

    </section>
  );
};