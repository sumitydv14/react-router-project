import { Link } from "react-router-dom";

const Footer = () => {
    return(
       <footer className="max-w-screen-2xl px-5 mx-auto py-5">
          <div className="w-full flex border-y border-gray-300 py-5">
             <div className="w-2/4">
             <div className="text-5xl font-bold">YOUR  <span className="text-amber-700">LOGO</span> </div>
             </div>
             <div className="w-2/4 flex ">
               <div className="w-full">
                  <span>Recourse</span>
                  <ul>
                     <li>
                        <Link to="" className="hover:text-amber-700">Home</Link>
                     </li>
                     <li>
                        <Link to="" className="hover:text-amber-700">About</Link>
                     </li>
                  </ul>
               </div>
               <div className="w-full">
                  <span>Follow us</span>
                  <ul>
                     <li>
                        <Link to="" className="hover:text-amber-700">Github</Link>
                     </li>
                     <li>
                        <Link to="" className="hover:text-amber-700">Discord</Link>
                     </li>
                  </ul>
               </div>
               <div className="w-full">
                  <span>LEGAL</span>
                  <ul>
                     <li>
                        <Link to="" className="hover:text-amber-700">Privacy Policy</Link>
                     </li>
                     <li>
                        <Link to="" className="hover:text-amber-700">Term & conditions</Link>
                     </li>
                  </ul>
               </div>
             </div>
          </div>
          <div className="copy-right-footer flex justify-between pt-5">
             <span>2025SumitYadav. All Rights Reserved.</span>
             <ul className="flex gap-2">
                <li className="cursor-pointer"><i className="fa-brands fa-facebook fa-xl hover:text-amber-700 duration-200"></i> </li>
                <li className="cursor-pointer"><i className="fa-solid fa-gamepad fa-xl hover:text-amber-700 duration-200"></i></li>
                <li className="cursor-pointer"><i className="fa-brands fa-twitter fa-xl hover:text-amber-700 duration-200"></i></li>
                <li className="cursor-pointer"><i className="fa-brands fa-github fa-xl hover:text-amber-700 duration-200"></i></li>
             </ul>
          </div>
       </footer>
    )
}
export default Footer;