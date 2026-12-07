import Card from "../components/Card";
import Button from "../components/Button";
import ProgressBar from "../components/ProgressBar";

function Shop() {
  return (
    <div className="w-full">
      <Card className="flex flex-col gap-3">
        <h2>Pine</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum maximus tellus ac vulputate.</p>
        <ProgressBar value={24}></ProgressBar>
        <ProgressBar value={24}></ProgressBar>
        <Button>Purchase</Button>
      </Card>
    </div>
  );
}

export default Shop;