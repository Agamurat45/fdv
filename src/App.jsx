import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import Detail from "./pages/Detail";

export default function App() {
  return (
    <div>
      
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc", marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Главная</Link>
        <Link to="/contacts" style={{ marginRight: "10px" }}>Контакты</Link>
        <Link to="/detail/1">Детально (ID: 1)</Link>
      </nav>

      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </div>
  );
}
