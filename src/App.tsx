import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import VersusPage from "./pages/VersusPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/versus" element={<VersusPage />} />
    </Routes>
  );
};

export default App;
