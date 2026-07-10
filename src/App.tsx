import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import NavBar from "./components/NavBar";

function App() {
  return (
    <Router>
      <>
        <NavBar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
        </Routes>
      </>
    </Router>
  );
}

export default App;
