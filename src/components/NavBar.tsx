import { Link } from "react-router-dom";

const NavBar = () => {
    return (
        <nav>
            <Link to="/">Dashboard</Link>
            {" | "}
            <Link to="/tasks/1">Example Details</Link>
        </nav>
    );
};

export default NavBar;