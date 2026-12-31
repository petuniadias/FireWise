import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import StepProgressBar from "../components/ui/StepProgressBar";

import { useAuthStore } from "../store/useAuthStore";
import {
  CHARACTERS,
  MASCOT,
  ONBOARDING_FIRE,
  ONBOARDING_INTRO,
  ONBOARDING_CHARACTER_HINT,
  ONBOARDING_DONE,
} from "../constants/onboarding";

const TOTAL_STEPS = 3;

function MascotMessage({ children }) {
  return (
    <div className="flex items-start gap-4">
      <img src={MASCOT} alt="" className="w-16 h-auto shrink-0 [image-rendering:pixelated]" />
      <p className="text-sm">{children}</p>
    </div>
  );
}

function ArrowButton({ label, Icon, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="border border-black dark:border-neutral-300 p-1 cursor-pointer"
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}

function Onboarding() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const updateLocalProfile = useAuthStore((s) => s.updateLocalProfile);

  const [step, setStep] = useState(0);
  const [characterIndex, setCharacterIndex] = useState(0);
  const [name, setName] = useState(user?.name ?? "");
  const [error, setError] = useState("");

  const character = CHARACTERS[characterIndex];

  const cycleCharacter = (dir) =>
    setCharacterIndex((i) => (i + dir + CHARACTERS.length) % CHARACTERS.length);

  function handleNext(e) {
    e.preventDefault();

    if (step === 1) {
      const trimmed = name.trim();
      if (!trimmed) {
        setError("Please enter your name.");
        return;
      }
      setError("");
      updateLocalProfile({ name: trimmed, character: character.id });
    }

    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
      return;
    }

    updateLocalProfile({ onboarded: true });
    navigate("/game");
  }

  const titles = ["A new beginning", "Choose your character", "All Set"];

  return (
    <Card className="w-full max-w-md mt-16 md:mt-24">
      <form onSubmit={handleNext} className="flex flex-col gap-6">
        <h4 className={step === 2 ? "text-center" : ""}>{titles[step]}</h4>

        {step === 0 && <MascotMessage>{ONBOARDING_INTRO}</MascotMessage>}

        {step === 1 && (
          <>
            <MascotMessage>{ONBOARDING_CHARACTER_HINT}</MascotMessage>

            <div className="flex items-center justify-between">
              <ArrowButton label="Previous character" Icon={ArrowLeft} onClick={() => cycleCharacter(-1)} />
              <img
                src={character.src}
                alt={`Character ${characterIndex + 1} of ${CHARACTERS.length}`}
                className={`w-24 h-24 object-contain ${character.className}`}
              />
              <ArrowButton label="Next character" Icon={ArrowRight} onClick={() => cycleCharacter(1)} />
            </div>

            <div className="flex flex-col gap-1">
              <Input
                id="onboarding-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Zé Afonso"
              >
                Enter your name
              </Input>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <MascotMessage>{ONBOARDING_DONE}</MascotMessage>
            <img
              src={ONBOARDING_FIRE}
              alt=""
              className="w-20 h-auto self-center [image-rendering:pixelated]"
            />
          </>
        )}

        <div className="flex items-center gap-4">
          <div className="flex-1">
            <StepProgressBar totalSteps={TOTAL_STEPS} currentStep={step} />
          </div>
          <Button
            type="submit"
            variant="dark"
            fullWidth={false}
            RightIcon={ArrowRight}
            className="py-2! px-3!"
          >
            Next
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default Onboarding;
