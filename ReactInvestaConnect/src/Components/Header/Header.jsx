
import { Link, useNavigate } from "react-router-dom"
import axiosClient from "../../axios-client";
import { UserStateContext } from "../../Context/AuthContext";
import Nav from "./Nav";
import { toast } from "../../services/sweet-alert";

const Header = () => {
    const navigate = useNavigate();
    const { setUser, setToken } = UserStateContext();

    const handleLogout = () => {
        axiosClient.post("/logout", { sessionToken: "ACCESS_SESSION" })
            .then(({ data }) => {
                setToken("");
                setUser("");
                
                navigate("/login");
                toast('success','Logout Successfully!')
            })
            .catch((err) => {
                if (err.response) {
                    console.log(err);
                }
            });
    };

    return (
        <header className="header-area header-sticky">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <Nav handleLogout={handleLogout} />
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;
