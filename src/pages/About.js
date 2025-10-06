import AboutSection from "../components/about/AboutSection";
import CommitmentSection from "../components/about/CommitmentSection";
import AboutHero from "../components/about/Hero";
import StatsSection from "../components/about/StatsSection";

function About(){
    return(
        <div>
            <AboutHero />
            <AboutSection />
            <StatsSection />
            <CommitmentSection />
        </div>
    )
}

export default About;