import { useEffect, useRef, useState } from "react";
import Button from "./ui/Button";
import Modal from "./ui/Modal";
import { useContentStore } from "../store/useContentStore";
import { useGameStore } from "../store/useGameStore";
import { useProgressStore } from "../store/useProgressStore";
import {
  describeConsequence,
  getRandomEventDelay,
  pickRandomEvent,
} from "../utils/events";

const OUTCOMES = {
  positive: { label: "Positive outcome", color: "bg-green-200" },
  neutral: { label: "Neutral outcome", color: "bg-gray-200" },
  negative: { label: "Negative outcome", color: "bg-red-200" },
};

function RandomEvent() {
  const events = useContentStore((s) => s.events);
  const loadContent = useContentStore((s) => s.loadContent);
  const applyEventConsequence = useGameStore((s) => s.applyEventConsequence);
  const addCoins = useProgressStore((s) => s.addCoins);

  const [event, setEvent] = useState(null);
  const [chosen, setChosen] = useState(null);
  const previousId = useRef(null);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  // The next event is only scheduled once the current one is closed
  useEffect(() => {
    if (event || events.length === 0) return;

    const timer = setTimeout(() => {
      const next = pickRandomEvent(events, previousId.current);
      if (!next) return;
      previousId.current = next.id;
      setEvent(next);
    }, getRandomEventDelay());

    return () => clearTimeout(timer);
  }, [event, events]);

  if (!event) return null;

  const handleChoose = (option) => {
    setChosen(option);
    applyEventConsequence(option.consequence);
    if (option.consequence?.coins) addCoins(option.consequence.coins);
  };

  // The player has to choose before the event can be closed
  const handleClose = () => {
    if (!chosen) return;
    setEvent(null);
    setChosen(null);
  };

  const outcome = OUTCOMES[chosen?.outcome] ?? OUTCOMES.neutral;
  const effects = describeConsequence(chosen?.consequence);

  return (
    <Modal onClose={handleClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="random-event-description"
        className="w-110 max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] overflow-y-auto border border-primary bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700 p-4 flex flex-col gap-4"
      >
        <h4>Random event</h4>
        <p id="random-event-description">{event.description}</p>

        {!chosen &&
          event.options.map((option) => (
            <Button
              key={option.text}
              variant="dark"
              className="whitespace-normal!"
              onClick={() => handleChoose(option)}
            >
              {option.text}
            </Button>
          ))}

        {chosen && (
          <>
            <p className={`w-fit px-3 py-1 text-neutral-900 ${outcome.color}`}>
              {outcome.label}
            </p>
            <p>{chosen.message}</p>
            <ul>
              {effects.length > 0 ? (
                effects.map((effect) => <li key={effect}>{effect}</li>)
              ) : (
                <li>Nothing changes.</li>
              )}
            </ul>
            <Button variant="dark" onClick={handleClose}>Continue</Button>
          </>
        )}
      </div>
    </Modal>
  );
}

export default RandomEvent;
