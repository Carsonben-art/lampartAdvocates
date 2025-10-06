import Hero from "../components/home/Hero";
import AboutSection from "../components/home/AboutSection"
import PracticeAreas from "../components/home/PracticeAreas";
import TeamSection from "../components/home/TeamSection";
import Testimonials from "../components/home/Testimonials";
import ContactSection from "../components/home/ContactSection";


function Home(){
    return(
        <div>
            <Hero />
            <AboutSection />
            <PracticeAreas />
            <TeamSection />
            <Testimonials />
            <ContactSection />
        </div>
    )
}
export default Home;