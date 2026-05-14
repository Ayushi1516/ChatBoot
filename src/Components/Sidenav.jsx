import SidenavHeader from "./SidenavHeader"
import ContactList from "./ContactList";

const Sidenav = () => {
    return (
        <div class="w-1/4 bg-white border-r border-gray-300">
            <SidenavHeader />
            <ContactList />
        </div>
    )
};

export default Sidenav;