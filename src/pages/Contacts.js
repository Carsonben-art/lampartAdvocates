import ContactSection from "../components/contacts/ContactSection";
import ContactsHero from "../components/contacts/ContactsHero";
import TeamSection from "../components/contacts/TeamSection";

function Contacts(){
    return(
        <div>
            <ContactsHero />
            <TeamSection />
            <ContactSection />
            
        </div>
    )
}

export default Contacts;