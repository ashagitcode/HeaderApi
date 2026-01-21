import { BrowserRouter } from "react-router-dom";
import HeaderAPI from "./components/HeaderAPI";

function App() {
  return (
    <BrowserRouter>
      <HeaderAPI />
    </BrowserRouter>
  );
}

export default App;