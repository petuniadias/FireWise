import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import { Tabs, TabList, Tab, TabPanel } from "../components/Tabs";
import Tag from "../components/ui/Tag.jsx";
import Input from "../components/ui/Input.jsx";
import TerrainGrid from "../components/TerrainGrid.jsx";
import { Filter, Search } from "lucide-react";

const shopTabs = [
    { id: "vegetation", label: "Edit", content: <div>Edit profile details here.</div> },
    { id: "password", label: "Change Password", content: <div>Change password form here.</div> },
    { id: "settings", label: "Settings", content: <div>Account settings here.</div> },
  ];

function Shop() {
  return (
    <div className="w-full flex flex-col xl:grid xl:grid-cols-[1fr_2fr] gap-6">
      <Card className="flex flex-col gap-6 items-center w-full h-fit">
        <div className="w-full">
          <h2>Pine</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum maximus tellus ac vulputate.</p>
        </div>
        <img src="/fire.png" className="w-64" alt="" />
        <div className="w-full flex flex-col gap-3">
          <Tag label="Pirófita"></Tag>

          <ProgressBar title="Flamebility" value={24}></ProgressBar>
          <ProgressBar title="Fire Resistance" value={50}></ProgressBar>
          <div className="flex justify-between">
            <div>Price</div>
            <div className="flex gap-2 items-center">
              <img src="/coin.png" alt="coin" />
              <p>2000</p>
            </div>
          </div>
        </div>
        <Button>Purchase</Button>
      </Card>

      <div className="flex flex-col gap-6">
        <Tabs defaultValue="vegetation" className="flex flex-col gap-4">
          <TabList className="border p-3 flex flex-col gap-3 w-full">
            <Tab value="vegetation">Vegation</Tab>
            <Tab value="terrain">Terrain</Tab>
            <Tab value="tools">Tools</Tab>
          </TabList>
          <div className="flex w-full gap-3 items-center">
            <Input LeftIcon={Search}/>
            <Button LeftIcon={Filter} fullWidth={false} variant="dark"> 
              Filter
            </Button>
          </div>

          <TabPanel value="vegetation">
            <TerrainGrid></TerrainGrid>
          </TabPanel>

          <TabPanel value="terrain">
            <TerrainGrid></TerrainGrid>
          </TabPanel>

          <TabPanel value="tools">
            <TerrainGrid></TerrainGrid>
          </TabPanel>
        </Tabs>

      </div>


    </div>
  );
}

export default Shop;