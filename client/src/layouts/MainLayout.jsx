import { useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const AUTH_PATHS = ["/", "/login", "/signup", "/forgot-password"];

function MainLayout({ children }) {
  const { pathname } = useLocation();
  const { isLoggedIn } = useAuth();

  const showSidebar = isLoggedIn && !AUTH_PATHS.includes(pathname);

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 min-h-0">
        {showSidebar && (
          <aside className="hidden md:block w-80 border-r border-r-gray-300">
            <Sidebar />
          </aside>
        )}
        <main className="flex-1 overflow-y-auto p-8 pb-16">
          <div className="flex justify-center items-start">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;