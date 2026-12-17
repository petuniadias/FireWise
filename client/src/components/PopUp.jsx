import Button from "./ui/Button";

function PopUp( ) {
  
  return(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-100 h-fit border border-primary bg-white p-3 flex flex-col gap-6 items-center">
        <div className="flex items-center w-full">
          <h4 className="w-full">Congratulations!</h4>
          <Button variant="outlined">X</Button>
        </div>
        <div className="w-48">
          <img className="w-full h-auto object-contain" src="/coin.png" alt="" />
        </div>

        <p>You won 10 coins!</p>
      </div>
    </div>

  );
}

export default PopUp;