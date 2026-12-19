import "./App.css";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Body from "./components/Body";

function App() {
  return (
    <>
      <Header />

      <div className="layout">
        <Navigation />
        <Body />
      </div>
    </>
  );
}

export default App;
