import { useState } from "react";
import {
  BrowserRouter,
  Navigate,
  NavLink,
  Route,
  Routes
} from "react-router-dom";
import { RiAccountCircleFill, RiCloseFill } from "react-icons/ri";
import "./App.css";
import Home from "./pages/Home.jsx";
import Users from "./pages/UserById.jsx";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <BrowserRouter>
      <div className="layout">
        {/* Main Content */}
        <main className="mainContent">
        <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />
          </Routes>
        </main>

        {/* Sidebar */}
        <aside
          className={`sidebar ${isOpen ? "open" : "closed"}`}
          id="mySidebar"
        >
          {/* Sidebar Toggle */}
          <div
            className={`iconNav ${isOpen ? "expanded" : "collapsed"}`}
            onClick={toggleNav}
          >
            {isOpen ? (
              <>
                <RiAccountCircleFill />
                <RiCloseFill />
              </>
            ) : (
              <RiAccountCircleFill />
            )}
          </div>

          {/* Navigation */}
          <nav className="navMenu">
            <NavLink to="/home">Dashboard</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/users">Users</NavLink>
            <NavLink to="/orders">Orders</NavLink>
            <NavLink to="/payments">Payments</NavLink>
          </nav>
        </aside>

      </div>
    </BrowserRouter>
  );
}

export default App;