import Button from "./ui/Button";
import StepProgressBar from "./ui/StepProgressBar";
import { LogOut } from "lucide-react";

function Questions({ onClose }) {
  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-110 h-fit border border-primary bg-white p-3 flex flex-col gap-3">
        <div className="flex gap-6">
          <StepProgressBar />
          <Button LeftIcon={LogOut} variant="dark" fullWidth={false} onClick={onClose}>Exit</Button>
        </div>
        <p>How does commercial thinning and underbrush clearance reduce wildfire risk in a managed forest?</p>
        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <div className="flex items-center justify-center border border-black w-fit h-fill aspect-square">A</div>
            <Button variant="dark">By increasing tree density to retain more moisture in the soil and understory.</Button>
          </div>

          <div className="flex gap-2">
            <div className="flex items-center justify-center border border-black w-fit h-fill aspect-square">A</div>
            <Button variant="dark">By increasing tree density to retain more moisture in the soil and understory.</Button>
          </div>

          <div className="flex gap-2">
            <div className="flex items-center justify-center border border-black w-fit h-fill aspect-square">A</div>
            <Button variant="dark">By increasing tree density to retain more moisture in the soil and understory.</Button>
          </div>
          
          <div className="flex gap-2">
            <div className="flex items-center justify-center border border-black w-fit h-fill aspect-square">A</div>
            <Button variant="dark">By increasing tree density to retain more moisture in the soil and understory.</Button>
          </div>
        </div>
      </div>
    </div>

  );
}

export default Questions;