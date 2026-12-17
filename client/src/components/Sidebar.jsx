import Button from "./ui/Button";
import { Gamepad2, User, LogOut } from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Sidebar({ onNavigate }) {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    onNavigate?.();
    navigate("/login", { replace: true });
  }

  return(
    <div className="bg-white flex flex-col justify-between gap-3 p-8 h-full">
      <div className="flex flex-col gap-3">
        <Link to="/game" className="block" onClick={onNavigate}>
          <Button LeftIcon={Gamepad2} variant={pathname === "/game" ? undefined : "outlined"}>Game</Button>
        </Link>
        <Link to="/profile" className="block" onClick={onNavigate}>
          <Button LeftIcon={User} variant={pathname === "/profile" ? undefined : "outlined"}>Profile</Button>
        </Link>
      </div>

      <Button LeftIcon={LogOut} variant="danger" onClick={handleLogout}>Logout</Button>
    </div>
  );
}

export default Sidebar;