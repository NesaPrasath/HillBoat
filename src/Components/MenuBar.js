import NavBar from "./NavBar";
import ProfileActions from "./ProfileActions";

export default function MenuBar(){

    return <div className="flex justify-between shadow-lg px-10 items-center py-2">
        <div><h1>HillBoat</h1></div>
        <div>
            <NavBar>
                <ProfileActions Actions={[{"action":"Edit Profile","href":"#"},{"action":"Change Password","href":"#"},{"action":"Logout","href":"#"}]}></ProfileActions>
            </NavBar>
        </div>
    </div>
}