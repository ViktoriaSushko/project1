import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
// import PrivateRoute from "./components/PrivateRoute";
import NavbarEmp from "./components/NavbarEmp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Departments from "./pages/Departments";
import Employees from "./pages/Employees";
function App() {
  return (
    <div className="App">
      <Router>
        <header>
          <NavbarEmp />
          <h2 className="container mt-3">Відділ кадрів</h2>
          <h4>Система управління відділом кадрів компанії</h4>
          <hr />
          {/* <PrivateRoute /> */}
        </header>
        <main className="container mt-3">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </main>
        <footer className="container mt-3">
          <hr />
          <p>&copy; My company - Kyiv, 2026</p>
        </footer>
      </Router>
    </div>
  );
}

export default App;
