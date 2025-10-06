import FAQsSection from "../components/services/FAQsSection";
import PracticeAreaHero from "../components/services/PracticeAreaHero";
import PracticeAreas from "../components/services/PracticeAreas";
import PracticeAreasSections from "../components/services/PractiseAreasSections";

function Services (){
    return(
        <div>
            <PracticeAreaHero />
            <PracticeAreas />
            <PracticeAreasSections />
            <FAQsSection />
        </div>
    )
}
export default Services;