import Button from "./Button";

import { Link } from "react-router-dom";

function Sidebar() {
  return(
    <div className="bg-white flex flex-col gap-3 p-8 h-full">
      <Link to="/game" className="block">
        <Button>Game</Button>
      </Link>
      <Link to="/shop" className="block">
        <Button variant="outlined">Shop</Button>
      </Link>
      <Link to="/" className="block">
        <Button variant="outlined">Logout</Button>
      </Link>
    </div>
  );
}

export default Sidebar;