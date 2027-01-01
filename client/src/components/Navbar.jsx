import { Menu, Trees } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useToggle } from "../hooks/useToggle";
import { useAuthStore } from "../store/useAuthStore";
import { useProgressStore } from "../store/useProgressStore";
import { AUTH_PATHS } from "../constants/navigation";

import Sidebar from "./Sidebar";
import Modal from "./ui/Modal";
import Questions from "./Questions";

function Navbar() {
  const { value: isOpen, setValue: setIsOpen, toggle: toggleMenu } = useToggle(false);
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);
  const coins = useProgressStore((s) => s.coins);
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);

  const showUserUI = Boolean(user) && !AUTH_PATHS.includes(pathname);
  const isDrawerOpen = showUserUI && isOpen;
  const navBorderClass = !isDrawerOpen ? "border-b border-b-gray-300" : "md:border-b md:border-b-gray-300";

  const closeMenu = () => setIsOpen(false);
  const closeQuestions = () => setIsQuestionsOpen(false);

  return (
    <header className="relative z-20">
      <nav className={`${navBorderClass} flex justify-between px-8 py-3 w-full`}>
        <div className="flex items-center gap-6">
          {showUserUI && (
            <button
              type="button"
              aria-label="Toggle navigation menu"
              className="md:hidden cursor-pointer"
              onClick={toggleMenu}
            >
              <Menu />
            </button>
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
            <img src="/coin.png" alt="coins" />
            <p>{coins}</p>
          </button>
        )}
      </nav>

      {isDrawerOpen && (
        <div className="fixed inset-0 top-16 overflow-y-auto md:hidden">
          <Sidebar onNavigate={closeMenu} />
        </div>
      )}

      {isQuestionsOpen && (
        <Modal onClose={closeQuestions} label="Quiz">
          <Questions onClose={closeQuestions} />
        </Modal>
      )}
    </header>
  );
}

export default Navbar;