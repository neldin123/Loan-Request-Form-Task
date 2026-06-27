import Loan from "./components/Loan";
import "./App.css";

const App = () => {
  const title = "Loan Project";
  return (
    <div>
      <Loan title={title} />
    </div>
  );
};

export default App;
