import { ArrowLeft, ArrowRight } from "lucide-react";
import Button from "./ui/Button";
import { getCharacter, getNextCharacter } from "../constants/onboarding";

export function CharacterAvatar({ characterId }) {
  const character = getCharacter(characterId);

  return (
    <div className="w-36">
      <img
        className={`w-full h-auto object-contain ${character.className}`}
        src={character.src}
        alt=""
      />
    </div>
  );
}

function CharacterPicker({ characterId, onChange }) {
  const move = (direction) => onChange(getNextCharacter(characterId, direction).id);

  return (
    <div className="flex justify-between items-center">
      <Button
        variant="dark"
        fullWidth={false}
        RightIcon={ArrowLeft}
        aria-label="Previous character"
        onClick={() => move(-1)}
      />
      <CharacterAvatar characterId={characterId} />
      <Button
        variant="dark"
        fullWidth={false}
        RightIcon={ArrowRight}
        aria-label="Next character"
        onClick={() => move(1)}
      />
    </div>
  );
}

export default CharacterPicker;
