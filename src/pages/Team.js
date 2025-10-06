import FirmCulture from "../components/team/FirmCulture";
import JoinOurTeam from "../components/team/JoinourTeam";
import ProfessionalTeam from "../components/team/ProfessionalTeam";
import TeamDescription from "../components/team/TeamDescription";
import TeamHero from "../components/team/TeamHero";
import TeamSection from "../components/team/TeamSection";

function Team(){
    return(
        <div>
            <TeamHero />
            <TeamDescription />
            <TeamSection />
            <ProfessionalTeam />
            <FirmCulture />
            <JoinOurTeam />
        </div>
    )
}
export default Team;