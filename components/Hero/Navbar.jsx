import { useState } from "react";
import Link from "next/link";
import NavLinks from "./links";
import Bluebutton from "../shared/Bluebutton";
import WarpLogo from "../shared/WarpLogo";

const Navbar = () => {
  const [isNavToggled, setIsNavToggled] = useState(false);

  return (
    <header className="pt-8 lg:pt-5 flex flex-col gap-8">
      <div>
        <div className="flex justify-between items-center">
          <Link href="#home">
            <a className="inline-flex" aria-label="WARP TECHNO home">
              <WarpLogo />
            </a>
          </Link>

          <ul className="hidden lg:flex items-center text-lg gap-14 font-medium text-qiskit-white 2xl:text-3xl 2xl:gap-24">
            {NavLinks.map((navLink) => {
              return (
                <li className="relative" key={navLink.content}>
                  <Link href={navLink.redirect}>
                    <a className="cursor-pointer hover:text-qiskit-yellow transition-all duration-500 relative">
                      {navLink.content === "Home" && (
                        <span className="absolute left-0 -bottom-[8px] h-[3px] w-4/6 bg-qiskit-white" />
                      )}
                      {navLink.content}
                    </a>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex">
            <Bluebutton title="Login" />
          </div>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isNavToggled}
            onClick={() => setIsNavToggled(!isNavToggled)}
            className="flex flex-col cursor-pointer gap-2 lg:hidden"
          >
            <span className="burger-line" />
            <span className="burger-line" />
            <span className="burger-line" />
          </button>
        </div>
      </div>

      {isNavToggled && (
        <div className="flex flex-col items-center lg:hidden">
          <ul className="flex flex-col items-center text-xl gap-10 font-medium text-qiskit-white">
            {NavLinks.map((navLink) => {
              return (
                <li className="relative" key={navLink.content}>
                  <Link href={navLink.redirect}>
                    <a className="cursor-pointer relative transition-all duration-500 hover:text-qiskit-yellow">
                      {navLink.content === "Home" && (
                        <span className="absolute left-0 -bottom-[8px] h-[3px] w-4/6 bg-qiskit-white" />
                      )}
                      {navLink.content}
                    </a>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
