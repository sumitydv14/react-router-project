import {  Link, NavLink } from "react-router-dom";

const Header = () => {
    return(
        <nav className="py-4 px-5 max-w-screen-2xl mx-auto flex items-center justify-between border-b border-b-gray-50">
            <div className="text-4xl font-bold">YOUR  <span className="text-amber-700">LOGO</span> </div>
            <ul className="flex flex-wrap">
                <li className="p-5">
                    <NavLink to="" className={({isActive}) => `${isActive ? 'text-amber-700': ''} duration-200 text-xl`}>Home</NavLink>
                </li>
                <li className="p-5">
                    <NavLink to="about" className={({isActive}) => `${isActive ? 'text-amber-700': ''} duration-200 text-xl`}>About</NavLink>
                </li>
                <li className="p-5">
                    <NavLink to="github" className={({isActive}) => `${isActive ? 'text-amber-700': ''} duration-200 text-xl`}>Github</NavLink>
                </li>
                <li className="p-5">
                    <NavLink to="contact" className={({isActive}) => `${isActive ? 'text-amber-700': ''} duration-200 text-xl`}>Contact us</NavLink>
                </li>
            </ul>
            <div className="flex gap-3 items-center">
               <Link to="#" className="" >Log in</Link>
               <button className="bg-amber-700 px-5 py-2 rounded-lg text-white">Get Started</button>
            </div>
        </nav>
    )
}
export default Header;