import "./App.css";
import Navbar from "./Components/Navbar";
import Leaders from "./Components/Leaders";
import Logos from "./Components/Logos";
import Contact from "./Components/Contact";
import Header from "./Components/Header";
import Stats from "./Components/Stats";

function App() {
  return (
    <>
      <Navbar />

      <Header />
      <Logos />
      <Stats />
      <Leaders />
      <Contact />
    </>
  );
}

export default App;
