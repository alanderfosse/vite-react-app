import { useRef, useState } from "react";
import { FileUploader, Button, FlexBox } from "@ui5/webcomponents-react";
import { BulletChart } from "@ui5/webcomponents-react-charts";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const fileInputRef = useRef(null); //to manipulate its internal input.
  const [fileName, setFileName] = useState(""); //Stores the name for display
  const [resetKey, setResetKey] = useState(0); //Force React clear the FileUploader when reset button is press
  const [count, setCount] = useState(0); //count for Press me button

  const handleFileChange = (event) => {
    const files = event.detail.files;
    if (files && files.length > 0) {
      setFileName(files.length === 1 ? files[0].name : `${files.length} files selected`);
    } else {
      setFileName("");
    }
  };

  const handleReset = () => {
    setFileName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = null; //clears native input
      fileInputRef.current.valueState = "None"; //resets UI state
    }
    setResetKey((prev) => prev + 1); //forces re-render
  };

  return (
    <>
      <div className="p-8 space-y-8 max-w-4xl mx-auto bg-gray-50 min-h-screen rounded-xl shadow-lg">
        <h1 className="text-4xl font-extrabold text-indigo-700 text-center">
          File Demo
        </h1>
      </div>

      <div className="logos">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>

      {/* Align FileUploader and Buttons in one row */}
      <FlexBox
        direction="Row"
        alignItems="Center"
        style={{ gap: "1rem", marginBottom: "1rem" }}
      >
        <FileUploader
          key={resetKey}
          id="fileUploader"
          ref={fileInputRef}
          onChange={handleFileChange}
          valueState="None"
          accept=".doc,.docx,.pdf,.txt,.rtf"
          multiple
        />

        <Button design="Emphasized" onClick={() => setCount((c) => c + 1)}>
          Press Me ({count})
        </Button>

        <Button
          design="Negative"
          onClick={handleReset}
          disabled={fileName === ""}
        >
          Clear File
        </Button>
      </FlexBox>

      {/* BulletChart below */}
      <BulletChart
        dataset={[
          { name: "January", sessions: 300, users: 100, volume: 350 },
          { name: "February", sessions: 330, users: 90, volume: 370 },
          { name: "March", sessions: 404, users: 0, volume: 446 },
        ]}
        dimensions={[{ accessor: "name", interval: 0 }]}
        layout="horizontal"
        measures={[
          { accessor: "sessions", label: "Active Sessions", type: "primary" },
          { accessor: "users", label: "Users", type: "additional" },
          { accessor: "volume", label: "Volume", type: "comparison" },
        ]}
      />
    </>
  );
}

export default App;
