import { Menu, Trees } from "lucide-react";
import { useToggle } from "../hooks/useToggle";

import Sidebar from "./Sidebar";

function Navbar() {
  const { value: isOpen, toggle: toggleMenu } = useToggle(false);

  return (
    <header className="relative z-2">
      <nav 
        className={`${
          isOpen ? "" : "border-b border-b-gray-300"
        } md:border-b md:border-b-gray-300 flex justify-between px-8 py-3 w-full`}
      >
        <div className="flex items-center gap-6">
          <Menu className="md:hidden" onClick={toggleMenu}/>
          <div className="flex items-center gap-3">
            <div className="bg-primary p-3">
              <Trees />
            </div>
            <h4>FIREWISE</h4>
          </div>
        </div>
      </nav>
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } absolute top-full left-0 bottom-0 h-screen w-full md:hidden`}
      >
        <Sidebar />
      </div>

    </header>

  )
}

export default Navbar;