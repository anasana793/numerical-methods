import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MethodPage from "./pages/MethodPage";

export default function App() {
  return (
    <BrowserRouter 
      future={{ 
        v7_startTransition: true, 
        v7_relativeSplatPath: true 
      }}
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/method/:name" element={<MethodPage />} />
      </Routes>
    </BrowserRouter>
  );
}
