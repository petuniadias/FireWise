import { useLocation } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { AUTH_PATHS, GAME_PATH } from "../constants/navigation";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Onboarding from "../components/Onboarding";

function MainLayout({ children }) {
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);

  const showSidebar = Boolean(user) && !AUTH_PATHS.includes(pathname);

  // On desktop the game fills the screen exactly, so it never needs to scroll
  const isGame = pathname === GAME_PATH;

  return (
    <div className="flex flex-col h-dvh">
      <Navbar />
      <div className="flex flex-1 min-h-0">
        {showSidebar && (
          <aside className="hidden md:block w-80 border-r border-r-gray-300 dark:border-r-neutral-800">
            <Sidebar />
          </aside>
        )}
        <main className={`flex-1 min-w-0 overflow-y-auto ${isGame ? "p-8" : "p-8 pb-16"}`}>
          <div className={`flex justify-center items-start ${isGame ? "md:h-full" : ""}`}>
            {children}
          </div>
        </main>
      </div>
      {showSidebar && !user.onboarded && <Onboarding />}
    </div>
  );
}

export default MainLayout;