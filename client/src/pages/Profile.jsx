import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Tag from "../components/ui/Tag";
import Toggle from "../components/ui/Toggle";
import Input from "../components/ui/Input";
import { Tabs, TabList, Tab, TabPanel } from "../components/Tabs";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MOCK_USER = {
  name: "Zé Pedro",
  character: "/character.svg",
  badges: [
    { name: "Firefighter", image: "/fire.png", level: 1 },
    { name: "Firefighter", image: "/fire.png", level: 2 },
    { name: "Firefighter", image: "/fire.png", level: 3 },
    { name: "Firefighter", image: "/fire.png", level: 1 },
    { name: "Firefighter", image: "/fire.png", level: 1 },
  ],
};

function Profile() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col gap-6">
      <Card className="flex flex-col items-center gap-3">
        <div className="w-36">
          <img className="w-full h-auto object-contain" src={`${MOCK_USER.character}`} alt="" />
        </div>
        <h2>{MOCK_USER.name}</h2>
      </Card>

      <Card>
        <div className="flex items-center gap-3 pb-3 justify-between">
          <h5>Badges</h5>
          <Button variant="dark" fullWidth={false} RightIcon={ArrowRight} onClick={() => navigate("/badges")}>
            See All
          </Button>
        </div>

        <hr />

        <div className="flex gap-3 pt-3">
          {MOCK_USER.badges.map((badge) => (
            <div className="flex flex-col items-center">
              <img src={`${badge.image}`} alt="" />
              <p>{badge.name}</p>
              <p>{badge.level} of 10</p>
            </div>
          ))}
        </div>
      </Card>

      <Tabs defaultValue="edit" className="flex flex-col gap-4">
        <TabList className="border p-3 flex flex-col gap-3 w-full">
          <Tab value="edit">Edit</Tab>
          <Tab value="password">Change Password</Tab>
          <Tab value="settings">Settings</Tab>
        </TabList>

        <TabPanel value="edit">
          <Card className="flex flex-col gap-3">
            <h4>Profile</h4>
            <Input>Name</Input>
            <Input>E-mail</Input>
            <div className="flex justify-between items-center">
              <Button variant="dark" fullWidth={false} RightIcon={ArrowLeft}></Button>
              <div className="w-36">
                <img className="w-full h-auto object-contain" src={`${MOCK_USER.character}`} alt="" />
              </div>
              <Button variant="dark" fullWidth={false} RightIcon={ArrowRight}></Button>
            </div>
            <Button variant="disabled">Save</Button>
          </Card>
        </TabPanel>

        <TabPanel value="password">
          <Card className="flex flex-col gap-3">
            <h4>Change Password</h4>
            <Input type="password">Password</Input>
            <Input type="password">Confirm Password</Input>
            <Button variant="disabled">Save</Button>
          </Card>
        </TabPanel>

        <TabPanel value="settings">
          <Card className="flex flex-col gap-3">
            <h4>Settings</h4>
            <div className="flex items-center justify-between">
              <p>Notifications</p>
              <Toggle defaultChecked={false} onChange={(value) => console.log(value)} />
            </div>
            <div className="flex items-center justify-between">
              <p>Dark Mode</p>
              <Toggle defaultChecked={false} onChange={(value) => console.log(value)} />
            </div>
            <Button variant="disabled">Save</Button>

          </Card>
        </TabPanel>
      </Tabs>
    </div>
  );
}

export default Profile;