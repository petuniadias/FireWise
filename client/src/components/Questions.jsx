import { useEffect, useState } from "react";
import Button from "./ui/Button";
import StepProgressBar from "./ui/StepProgressBar";
import { LogOut } from "lucide-react";
import { useContentStore } from "../store/useContentStore";
import PopUp from "./PopUp";
import { useProgressStore } from "../store/useProgressStore";
import { MAX_QUIZ_COINS } from "../constants/game";

function Questions({ onClose }) {
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const questions = useContentStore((s) => s.questions);
  const loadContent = useContentStore((s) => s.loadContent);
  const [current, setCurrent] = useState(0);
  const [reward, setReward] = useState(null);
  const addCoins = useProgressStore((s) => s.addCoins);
  
  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const question = questions[current];

  if (!question) return null;

  if (reward !== null) return <PopUp coins={reward} onClose={onClose} />;

  const answered = selected !== null;

  const handleAnswer = (index) => {
    if (answered) return; // ignore clicks after answering
    setSelected(index);
    if (question.options[index].is_correct) setScore((s) => s + 1);
  };

  const handleNext = () => {
    setSelected(null);
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      const coins = Math.round((score / questions.length) * MAX_QUIZ_COINS);
      if (coins > 0) {
        addCoins(coins);
        setReward(coins);
      } else {
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-110 h-fit border border-primary bg-white p-3 flex flex-col gap-3">
        <div className="flex gap-6">
          <StepProgressBar totalSteps={questions.length} currentStep={current} />
          <Button LeftIcon={LogOut} variant="dark" fullWidth={false} onClick={onClose}>Exit</Button>
        </div>
        <p>{question.text}</p>
        <div className="flex flex-col gap-2">
          {question.options.map((option, index) => {
            const isSelected = selected === index;
            const color = !answered
              ? ""
              : option.is_correct
              ? "bg-green-200"
              : isSelected
              ? "bg-red-200"
              : "";

            return (
              <div key={index} className="flex gap-2">
                <div className={`flex items-center justify-center border border-black w-fit h-fill aspect-square ${color}`}>
                  {String.fromCharCode(65 + index)}
                </div>
                <Button variant="dark" onClick={() => handleAnswer(index)}>{option.text}</Button>
              </div>
            );
          })}
        </div>
        {answered && (
          <div className="flex flex-col gap-2 border border-primary p-3">
            <p>
              {question.options[selected].is_correct ? "Correct!" : "Not quite."}
            </p>
            <p>{question.explanation}</p>
            <Button variant="dark" onClick={handleNext}>
              {current + 1 < questions.length ? "Next" : "Finish"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Questions;