import { useState } from "react";
import { Link } from "react-router-dom";
import {FaTimes} from "react-icons/fa";
import {CiMenuFries} from "react-icons/ci";

const Nav = () => {
  const [click, setClick] = useState(false);
  const handleClick = () => setClick(!click);
  const content = (
    <>
      <div className="lg:hidden block absolute top-16 w-full left-0 right-0 bg-me-bg-menu transition">
        <ul className="text-center text-xl p-20">
          <Link spy={true} smooth={true} to="Home">
            <li className="my-4 py-4 border-b border-me-bg-menu hover:bg-me-bg-folio hover:rounded">
              Home
            </li>
          </Link>
          <Link spy={true} smooth={true} to="About">
            <li className="my-4 py-4 border-b border-me-bg-menu hover:bg-me-bg-folio hover:rounded">
              About
            </li>
          </Link>
          <Link spy={true} smooth={true} to="Services">
            <li className="my-4 py-4 border-b border-me-bg-menu hover:bg-me-bg-folio hover:rounded">
              Services
            </li>
          </Link>
          <Link spy={true} smooth={true} to="Projects">
            <li className="my-4 py-4 border-b border-me-bg-menu hover:bg-me-bg-folio hover:rounded">
              Projects
            </li>
          </Link>
          <Link spy={true} smooth={true} to="Contact">
            <li className="my-4 py-4 border-b border-me-bg-menu hover:bg-me-bg-folio hover:rounded">
              Contact
            </li>
          </Link>
        </ul>
      </div>
    </>
  );
  return (
    <nav>
      <div className="h-10vh flex justify-between z-50 text-white lg:py-5 px-20 py-4 border-b border-me-bg-menu">
        <div className="flex items-center flex-1">
          <img className="w-20" src="./logo.svg" alt="logo" />
          <span className="text-3xl font-bold">M H MARUF</span>
        </div>
        <div className="lg:flex md:flex lg: flex-1 items center justify-end font-normal hidden">
          <div className="flex-10">
            <ul className="flex gap-8 mr-16 text-[18px]">
              <Link spy={true} smooth={true} to="Home">
                <li className="hover:text-me-primary transition border-b-2 border-me-bg-menu hover:border-me-primary cursor-pointer">
                  Home
                </li>
              </Link>
              <Link spy={true} smooth={true} to="About">
                <li className="hover:text-me-primary transition border-b-2 border-me-bg-menu hover:border-me-primary cursor-pointer">
                  About
                </li>
              </Link>
              <Link spy={true} smooth={true} to="Services">
                <li className="hover:text-me-primary transition border-b-2 border-me-bg-menu hover:border-me-primary cursor-pointer">
                  Services
                </li>
              </Link>
              <Link spy={true} smooth={true} to="Projects">
                <li className="hover:text-me-primary transition border-b-2 border-me-bg-menu hover:border-me-primary cursor-pointer">
                  Projects
                </li>
              </Link>
              <Link spy={true} smooth={true} to="Contact">
                <li className="hover:text-me-primary transition border-b-2 border-me-bg-menu hover:border-me-primary cursor-pointer">
                  Contact
                </li>
              </Link>
            </ul>
          </div>
        </div>
        <div>{click && content}</div>

        <button className="block sm:hidden transition" onClick={handleClick}>
          {click ? <FaTimes /> : <CiMenuFries />}
        </button>
      </div>
    </nav>
  );
};

export default Nav;
