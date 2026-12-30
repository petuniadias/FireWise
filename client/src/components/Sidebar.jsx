import Button from "./ui/Button";
import { Gamepad2, User, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const NAV_ITEMS = [
  { to: "/game", label: "Game", Icon: Gamepad2 },
  { to: "/profile", label: "Profile", Icon: User },
];

function Sidebar({ onNavigate }) {
  const { pathname } = useLocation();
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    onNavigate?.();
    navigate("/login", { replace: true });
  }

  return (
    <aside
      aria-label="Sidebar"
      className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 border-r border-neutral-200 dark:border-neutral-800 flex flex-col justify-between gap-3 p-8 h-full"
    >
      <nav className="flex flex-col gap-3">
        {NAV_ITEMS.map(({ to, label, Icon }) => (
          <Link key={to} to={to} className="block" onClick={onNavigate}>
            <Button
              LeftIcon={Icon}
              variant={pathname === to ? undefined : "outlined"}
            >
              {label}
            </Button>
          </Link>
        ))}
      </nav>

      <Button
        type="button"
        LeftIcon={LogOut}
        variant="danger"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </aside>
  );
}

export default Sidebar;