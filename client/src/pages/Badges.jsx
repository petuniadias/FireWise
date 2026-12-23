import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";

const MAX_LEVEL = 10;

const BADGES = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  name: "Firefighter",
  image: "/fire.png",
  level: 1,
}));

function Badges() {
  const navigate = useNavigate();

  return (
    <Card className="w-full flex flex-col gap-6">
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

      <div className="grid grid-cols-4 gap-4">
        {BADGES.map((badge) => {
          const progress = (badge.level / MAX_LEVEL) * 100;

          return (
            <div
              key={badge.id}
              className="flex flex-col items-center gap-3 border border-gray-200 px-3 py-5 text-center"
            >
              <img
                className="h-16 w-16 object-contain"
                src={badge.image}
                alt={`${badge.name} badge`}
              />

              <div className="flex w-full flex-col items-center gap-2">
                <p className="w-full truncate font-medium">{badge.name}</p>

                <div className="h-1.5 w-full bg-gray-200">
                  <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-xs text-gray-500">
                  Level {badge.level} of {MAX_LEVEL}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default Badges;
