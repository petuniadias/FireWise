import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuthStore } from "../store/useAuthStore";
import { useProgressStore } from "../store/useProgressStore";
import { MAX_BADGE_LEVEL } from "../constants/profile";

const FALLBACK_BADGES = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  name: "Firefighter",
  image: "/fire.png",
  level: 1,
}));

function Badges() {
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const badges = useProgressStore((s) => s.badges);
  const loading = useProgressStore((s) => s.loading);
  const error = useProgressStore((s) => s.error);
  const loadProgress = useProgressStore((s) => s.loadProgress);

  useEffect(() => {
    if (user?.id) {
      loadProgress(user.id, { force: true });
    }
  }, [user?.id, loadProgress]);

  const items = badges?.length ? badges : FALLBACK_BADGES;

  return (
    <Card className="w-full flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h5>Badges</h5>
        <Button
          variant="dark"
          fullWidth={false}
          LeftIcon={ArrowLeft}
          onClick={() => navigate(-1)}
        >
          Go back
        </Button>
      </div>

      <hr />

      {loading && badges.length === 0 && (
        <p className="text-sm text-gray-500">Loading badges...</p>
      )}

      {error && badges.length === 0 && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <div className="grid grid-cols-4 gap-4">
        {items.map((badge, index) => {
          const level = badge.level ?? 0;
          const progress = Math.min((level / MAX_BADGE_LEVEL) * 100, 100);

          return (
            <div
              key={badge.id ?? index}
              className="flex flex-col items-center gap-3 border border-gray-200 px-3 py-5 text-center"
            >
              <img
                className="h-16 w-16 object-contain"
                src={badge.image || "/fire.png"}
                alt={`${badge.name} badge`}
              />

              <div className="flex w-full flex-col items-center gap-2">
                <p className="w-full truncate font-medium">{badge.name}</p>

                <div className="h-1.5 w-full bg-gray-200">
                  <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
                </div>

                <p className="text-xs text-gray-500">
                  Level {level} of {MAX_BADGE_LEVEL}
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
