import { useState } from "react";
import { AboutStory } from "./AboutStory";
import { CTA } from "./CTA";
import { Hero } from "./Hero";
import { Legacy } from "./HonorsLegacy";
import { MissionVision } from "./MissionVision";
import { Organizers } from "./Organizers";
import { Partners } from "./Partners";
import TournamentStats from "./TournamentStats";

const About =()=>{
    return(
        <div>
            <section>
                <Hero/>
            </section>
            <section>
                <AboutStory/>
            </section>
             <section>
                <TournamentStats/>
            </section>
            <section>
                <MissionVision/>
            </section>
            <section>
                <Organizers/>
            </section>
            <section>
                <Legacy/>
            </section>
            <section>
                <Partners/>
            </section>
            <section>
                <CTA/>
            </section>
        </div>
    )
}
export default About;