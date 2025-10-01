import { Link } from "react-router-dom";
import style from './Nav.module.css';

export default function NavBar() {
    return (
        <nav className={style.nav}>
            <Link to="/">
                <div>People</div>
            </Link>
             <Link to="/planet">
                <div>Planet</div>
            </Link>
            <Link to="/ship">
                <div>Starships</div>
            </Link>
        </nav>
    )
}