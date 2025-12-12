import {Link} from "react-router-dom";

export default function Navbar(){
    return (
         <nav className="bg-gray-400 text-black font-semibold shadow-xl p-4">
            <ul className="flex gap-4 justify-end px-5">
                <li>
                <Link to="/">Home</Link>
                </li>
                <li>
                <Link to="/owner">Owner</Link>
                </li>
            </ul>
        </nav>
    );
}