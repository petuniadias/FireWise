import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

function EmptyState() {
  return(
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center">
        <h1>404</h1>
        <p className="text-gray-400">No page found</p>
      </div>

      <Link to="/">
          <Button>Back to home</Button>
      </Link>
    </div>
  );
}

export default EmptyState;