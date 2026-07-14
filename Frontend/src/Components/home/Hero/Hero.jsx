import { HeroContent,HeroImage } from "."

 export const Hero = () => {
  return (
    <section className="bg-slate-50">
        <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-6 py-16">
            <div className=" grid grid-cols-1 gap-12 items-center lg:grid-cols-2 w-full ">
                <HeroContent/>
                <HeroImage/>

            </div>
      
    </div>
    </section>
    
  )
}
