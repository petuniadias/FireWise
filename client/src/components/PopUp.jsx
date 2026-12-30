import Button from "./ui/Button";

function PopUp({ coins = 0, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md h-fit border border-primary bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700 p-4 flex flex-col gap-6 items-center">
        <div className="flex items-center w-full gap-3">
          <h4 className="w-full">Congratulations!</h4>
          <Button variant="outlined" onClick={onClose}>X</Button>
        </div>
        <div className="w-48">
          <img className="w-full h-auto object-contain" src="/coin.png" alt="" />
        </div>

        <p>You won {coins} coins!</p>
      </div>
    </div>
  );
}

export default PopUp;