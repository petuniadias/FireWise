import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Toggle from "../components/ui/Toggle";
import Input from "../components/ui/Input";
import { Tabs, TabList, Tab, TabPanel } from "../components/Tabs";

import { useAuthStore } from "../store/useAuthStore";
import { useProgressStore } from "../store/useProgressStore";
import { useThemeStore } from "../store/useThemeStore";

import {
  CHARACTER,
  MAX_BADGE_LEVEL,
  PROFILE_SETTING_ROWS,
  PROFILE_TABS,
} from "../constants/profile";
import { getCharacter } from "../constants/onboarding";

function CharacterAvatar({ characterId }) {
  const character = getCharacter(characterId);
  return (
    <div className="w-36">
      <img className={`w-full h-auto object-contain ${character.className}`} src={character.src ?? CHARACTER} alt="" />
    </div>
  );
}

function Profile() {
  const navigate = useNavigate();

  const user = useAuthStore((s) => s.user);
  const authLoading = useAuthStore((s) => s.loading);
  const updateProfile = useAuthStore((s) => s.updateProfile);

  const badges = useProgressStore((s) => s.badges);
  const loadProgress = useProgressStore((s) => s.loadProgress);

  const dark = useThemeStore((s) => s.dark);
  const notifications = useThemeStore((s) => s.notifications);
  const setDark = useThemeStore((s) => s.setDark);
  const setNotifications = useThemeStore((s) => s.setNotifications);

  const [form, setForm] = useState({ name: "", email: "" });
  const [settings, setSettings] = useState({ dark, notifications });
  const [saveError, setSaveError] = useState(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setSettings({ dark, notifications });
  }, [dark, notifications]);

  useEffect(() => {
    if (user?.id) loadProgress(user.id);
  }, [user?.id, loadProgress]);

  if (!user) return <p>Please log in.</p>;

  const currentName = user.name ?? user.email?.split("@")[0] ?? "";
  const currentEmail = user.email ?? "";

  const trimmedName = form.name.trim();
  const trimmedEmail = form.email.trim();
  const nameChanged = trimmedName !== "" && trimmedName !== currentName;
  const emailChanged = trimmedEmail !== "" && trimmedEmail !== currentEmail;
  const hasChanges = nameChanged || emailChanged;

  const settingsChanged =
    settings.dark !== dark || settings.notifications !== notifications;

  const handleSaveSettings = () => {
    setDark(settings.dark);
    setNotifications(settings.notifications);
  };

  const handleSave = async () => {
    setSaveError(null);
    setSavedNotice(false);

    if (emailChanged && !trimmedEmail.includes("@")) {
      setSaveError("Please enter a valid email address.");
      return;
    }

    try {
      await updateProfile({
        name: nameChanged ? trimmedName : undefined,
        email: emailChanged ? trimmedEmail : undefined,
      });
      setForm({ name: "", email: "" });
      setSavedNotice(true);
    } catch (err) {
      setSaveError(err?.message || "Failed to update profile.");
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <Card className="flex flex-col items-center gap-3">
        <CharacterAvatar characterId={user.character} />
        <h2>{currentName}</h2>
      </Card>

      <Card>
        <div className="flex items-center gap-3 pb-3 justify-between">
          <h5>Badges</h5>
          <Button
            variant="dark"
            fullWidth={false}
            RightIcon={ArrowRight}
            onClick={() => navigate("/badges")}
          >
            See All
          </Button>
        </div>

        <hr />

        <div className="flex gap-3 pt-3">
          {badges.map((badge) => (
            <div key={badge.id} className="flex flex-col items-center">
              <img src={badge.image} alt="" />
              <p>{badge.name}</p>
              <p>
                {badge.level} of {MAX_BADGE_LEVEL}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Tabs defaultValue="edit" className="flex flex-col gap-4">
        <TabList className="border p-3 flex flex-col gap-3 w-full">
          {PROFILE_TABS.map(({ value, label }) => (
            <Tab key={value} value={value}>
              {label}
            </Tab>
          ))}
        </TabList>

        <TabPanel value="edit">
          <Card className="flex flex-col gap-3">
            <h4>Profile</h4>
            <Input
              placeholder={currentName}
              value={form.name}
              onChange={(e) => {
                setSavedNotice(false);
                setForm((f) => ({ ...f, name: e.target.value }));
              }}
            >
              Name
            </Input>
            <Input
              placeholder={currentEmail}
              value={form.email}
              onChange={(e) => {
                setSavedNotice(false);
                setForm((f) => ({ ...f, email: e.target.value }));
              }}
            >
              E-mail
            </Input>
            <div className="flex justify-between items-center">
              <Button variant="dark" fullWidth={false} RightIcon={ArrowLeft} />
              <CharacterAvatar characterId={user.character} />
              <Button variant="dark" fullWidth={false} RightIcon={ArrowRight} />
            </div>
            {saveError && <p className="text-sm text-red-500">{saveError}</p>}
            {savedNotice && (
              <p className="text-sm text-green-600">Profile updated.</p>
            )}
            <Button
              variant={hasChanges && !authLoading ? "default" : "disabled"}
              disabled={!hasChanges || authLoading}
              onClick={handleSave}
            >
              {authLoading ? "Saving..." : "Save"}
            </Button>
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
            {PROFILE_SETTING_ROWS.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between">
                <p>{label}</p>
                <Toggle
                  defaultChecked={settings[key]}
                  onChange={(value) =>
                    setSettings((s) => ({ ...s, [key]: value }))
                  }
                />
              </div>
            ))}
            <Button
              variant={settingsChanged ? "default" : "disabled"}
              disabled={!settingsChanged}
              onClick={handleSaveSettings}
            >
              Save
            </Button>
          </Card>
        </TabPanel>
      </Tabs>
    </div>
  );
}

export default Profile;