import { Menu, Trees } from "lucide-react";
import { useToggle } from "../hooks/useToggle";
import { useAuth } from "../hooks/useAuth";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Sidebar from "./Sidebar";
import Modal from "./ui/Modal";
import Questions from "./Questions";

const AUTH_PATHS = ["/", "/login", "/signup", "/forgot-password"];

function Navbar() {
  const { value: isOpen, setValue: setIsOpen, toggle: toggleMenu } = useToggle(false);
  const { pathname } = useLocation();
  const { isLoggedIn } = useAuth();
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);
  const closeQuestions = () => setIsQuestionsOpen(false);

  const showUserUI = isLoggedIn && !AUTH_PATHS.includes(pathname);

  useEffect(() => {
    if (!showUserUI && isOpen) {
      toggleMenu();
    }
  }, [showUserUI, isOpen, toggleMenu]);

  return (
    <header className="relative z-2">
      <nav 
        className={`${
          isOpen ? "" : "border-b border-b-gray-300"
        } md:border-b md:border-b-gray-300 flex justify-between px-8 py-3 w-full`}
      >
        <div className="flex items-center gap-6">
          {showUserUI && (
            <Menu className="md:hidden" onClick={toggleMenu}/>
          )}

          <div className="flex items-center gap-3">
            <div className="bg-primary p-3">
              <Trees />
            </div>
            <h4>FIREWISE</h4>
          </div>
        </div>

        {showUserUI && (
          <button
            type="button" 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setIsQuestionsOpen(true)}
          >
            <img src="/coin.png" alt="" />
            <p>2000</p>
          </button>
        )}

      </nav>
      {showUserUI && (
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } fixed inset-0 top-16 overflow-y-auto md:hidden`}
        >
          <Sidebar onNavigate={() => setIsOpen(false)} />
        </div>
      )}

      {isQuestionsOpen && (
        <Modal onClose={closeQuestions}>
          <Questions onClose={closeQuestions} />
        </Modal>
      )}

    </header>

  )
}

export default Navbar;