import { useState } from "react";
import BottomNav from "./components/BottomNav.jsx";
import ActivityTab from "./tabs/ActivityTab.jsx";
import PlanTab from "./tabs/PlanTab.jsx";
import ProfileTab from "./tabs/ProfileTab.jsx";
import StatsTab from "./tabs/StatsTab.jsx";
import ConnectScreen from "./screens/ConnectScreen.jsx";
import LoginScreen from "./screens/LoginScreen.jsx";
import RegisterScreen from "./screens/RegisterScreen.jsx";
import WelcomeScreen from "./screens/WelcomeScreen.jsx";

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [tab, setTab] = useState("plan");

  const enterApp = () => setScreen("app");

  return (
    <div className="app-container">
      <div className="mobile-frame">
        {screen === "welcome" && <WelcomeScreen setScreen={setScreen} />}
        {screen === "register" && <RegisterScreen setScreen={setScreen} />}
        {screen === "login" && <LoginScreen setScreen={setScreen} enterApp={enterApp} />}
        {screen === "connect" && <ConnectScreen setScreen={setScreen} enterApp={enterApp} />}
        {screen === "app" && (
          <div className="main-app">
            <div className="tab-content">
              {tab === "plan" && <PlanTab setTab={setTab} />}
              {tab === "stats" && <StatsTab />}
              {tab === "activity" && <ActivityTab />}
              {tab === "profile" && <ProfileTab setScreen={setScreen} />}
            </div>
            <BottomNav tab={tab} setTab={setTab} />
          </div>
        )}
      </div>
    </div>
  );
}
