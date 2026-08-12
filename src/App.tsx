import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="app-container">
        <h1>React + TypeScript</h1>

        <div className="card">
          <Greeting name="Abderahmen" />
        </div>

        <div className="card">
          <Counter />
        </div>
      </div>
    </div>
  );
}

export default App;