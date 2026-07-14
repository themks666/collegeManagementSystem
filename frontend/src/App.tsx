import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
const App = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route element={<><Home></Home></>} path="/"></Route>
      </Routes>
    </div>
  );
};

export default App;
