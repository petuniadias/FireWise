function StepProgressBar({ totalSteps = 6, currentStep = 0 }) {
  return (
    <div className="flex items-center gap-2 w-full">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 flex-1 ${index <= currentStep ? "bg-primary" : "bg-gray-300"}`}
        />
      ))}
    </div>
  );
}

export default StepProgressBar;