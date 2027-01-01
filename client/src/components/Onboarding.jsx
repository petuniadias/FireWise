import { useState } from "react";
import { ArrowRight } from "lucide-react";

import Button from "./ui/Button";
import Input from "./ui/Input";
import Modal from "./ui/Modal";
import StepProgressBar from "./ui/StepProgressBar";
import CharacterPicker from "./CharacterPicker";

import { useAuthStore } from "../store/useAuthStore";
import {
  getCharacter,
  MASCOT,
  ONBOARDING_FIRE,
  ONBOARDING_INTRO,
  ONBOARDING_CHARACTER_HINT,
  ONBOARDING_DONE,
} from "../constants/onboarding";

const TITLES = ["A new beginning", "Choose your character", "All set"];
const MESSAGES = [ONBOARDING_INTRO, ONBOARDING_CHARACTER_HINT, ONBOARDING_DONE];
const LAST_STEP = TITLES.length - 1;

// Shown until the player finishes it: it can't be closed or skipped
function Onboarding() {
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);

  const [step, setStep] = useState(0);
  const [characterId, setCharacterId] = useState(getCharacter(user?.character).id);
  const [name, setName] = useState(user?.name ?? "");
  const [error, setError] = useState("");

  function handleNext(e) {
    e.preventDefault();

    if (step === 1) {
      const trimmedName = name.trim();
      if (!trimmedName) return setError("Please enter your name.");
      setError("");
      updateProfile({ name: trimmedName, character: characterId });
    }

    if (step < LAST_STEP) return setStep(step + 1);
    updateProfile({ onboarded: true });
  }

  return (
    <Modal dismissible={false} label="Welcome to FireWise">
      <form onSubmit={handleNext} className="flex flex-col gap-6">
        <h4>{TITLES[step]}</h4>

        <div className="flex items-start gap-3">
          <img src={MASCOT} alt="" className="w-16 h-auto shrink-0" />
          <p>{MESSAGES[step]}</p>
        </div>

        {step === 1 && (
          <>
            <CharacterPicker characterId={characterId} onChange={setCharacterId} />
            <div className="flex flex-col gap-1">
              <Input
                id="onboarding-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="Ex.: Zé Afonso"
              >
                Enter your name
              </Input>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
          </>
        )}

        {step === LAST_STEP && (
          <img src={ONBOARDING_FIRE} alt="" className="w-20 h-auto self-center" />
        )}

        <div className="flex items-center gap-6">
          <StepProgressBar totalSteps={TITLES.length} currentStep={step} />
          <Button type="submit" variant="dark" fullWidth={false} RightIcon={ArrowRight}>
            {step === LAST_STEP ? "Start" : "Next"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default Onboarding;
