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

  const handleClose = () => {
    setEvent(null);
    setChosen(null);
  };

  const outcome = OUTCOMES[chosen?.outcome] ?? OUTCOMES.neutral;
  const effects = describeConsequence(chosen?.consequence);

  return (
    <Modal onClose={handleClose} dismissible={Boolean(chosen)} label="Random event">
      <h4>Random event</h4>
      <p>{event.description}</p>

      {!chosen && (
        <div className="flex flex-col gap-3">
          {event.options.map((option) => (
            <Button
              key={option.text}
              variant="dark"
              className="whitespace-normal!"
              onClick={() => handleChoose(option)}
            >
              {option.text}
            </Button>
          ))}
        </div>
      )}

      {chosen && (
        <>
          <div className="flex flex-col gap-3">
            <p className={`w-fit p-2 text-neutral-900 ${outcome.color}`}>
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
          </div>
          <Button variant="dark" onClick={handleClose}>Continue</Button>
        </>
      )}
    </Modal>
  );
}

export default RandomEvent;
