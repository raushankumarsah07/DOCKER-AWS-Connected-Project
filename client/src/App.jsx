import { useState } from "react";
import "./App.css";
import "./index.css";
import { Editor } from "@monaco-editor/react";

function App() {
  const [code, setCode] = useState("// Write your code here");

  return (
    <main className="h-screen w-full bg-gray-950 flex gap-3 p-3">
      {/* Left Side - Problem Description */}
      <aside className="h-full w-1/4 bg-[#fffdf3] rounded-lg p-4 overflow-y-auto">
        <h2 className="text-xl font-bold text-black">Problem Description</h2>

        <p className="mt-4 text-gray-600">
          Welcome to the coding platform. Write your solution in the editor.
        </p>
      </aside>

      {/* Right Side - Monaco Editor */}
      <section className="h-full w-3/4 bg-[#1e1e1e] rounded-lg overflow-hidden">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={(value) => setCode(value || "")}
          theme="vs-dark"
          options={{
            fontSize: 15,
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            padding: { top: 15 },
            wordWrap: "on",
          }}
        />
      </section>
    </main>
  );
}

export default App;
