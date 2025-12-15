import { Link } from "react-router-dom";

export default function Header(){
    return(
        <nav style={{ padding: "10px", display: "flex", gap: "20px" }}>
            <Link to="/">Home</Link>
            <Link to="/operation">Operation</Link>
            <Link to="/infrastructure">Infrastructure</Link>
            <Link to="/management">Management</Link>
        </nav>
    )
}