import ToggleSwitch from "./src/components/ToggleSwitch";
// App.js
const App = () => {
  return (
    <div
      style={{
        padding: "30px",
        background: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <h2>iOS/Android Style Toggles</h2>
      <ToggleSwitch label="WiFi" />
      <ToggleSwitch label="Bluetooth" />
      <ToggleSwitch label="Dark Mode" />
    </div>
  );
};
export default App;
