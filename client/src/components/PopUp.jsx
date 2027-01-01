import Button from "./ui/Button";

// Content of the reward modal: it has to be rendered inside a Modal
function PopUp({ coins = 0, onClose }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h4>Congratulations!</h4>
        <Button variant="outlined" fullWidth={false} onClick={onClose}>X</Button>
      </div>
      <img className="w-48 h-auto self-center object-contain" src="/coin.png" alt="" />
      <p className="text-center">You won {coins} coins!</p>
    </>
  );
}

export default PopUp;
