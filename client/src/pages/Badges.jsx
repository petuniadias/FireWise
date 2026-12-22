import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";

const BADGES = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  name: "Firefighter",
  progress: "1 of 10",
}));

function Badges() {
  const navigate = useNavigate();

  return (
    <Card className="w-full flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h5>Badges</h5>
        <Button
          type="button"
          variant="dark"
          fullWidth={false}
          LeftIcon={ArrowLeft}
          onClick={() => navigate(-1)}
        >
          Go back
        </Button>
      </div>

      <hr />

      <div className="grid grid-cols-4 gap-x-2 gap-y-4 pt-3">
        {BADGES.map((badge) => (
          <div key={badge.id} className="flex flex-col items-center text-center">
            <img
              className="h-12 w-12 object-contain"
              src="/fire.png"
              alt={`${badge.name} badge`}
            />
            <p className="text-xs">{badge.name}</p>
            <p className="text-xs">{badge.progress}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default Badges;