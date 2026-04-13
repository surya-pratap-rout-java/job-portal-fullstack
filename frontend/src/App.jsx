import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Register from "./pages/Register";
import PostJob from "./pages/PostJob";
import Navbar from "./components/Navbar";
import Applications from "./pages/Applications";

function App() {
  return (
    <BrowserRouter>
         <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/register" element={<Register />} />
        <Route path="/post-job" element={<PostJob />} />
        <Route path="/applications" element={<Applications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;