import { BrowserRouter, Routes, Route } from "react-router-dom";
import Jobs from "./pages/User/Jobs";
import MyApplications from "./pages/User/MyApplications";
import MyFavourites from "./pages/User/MyFavourites";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Jobs />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/favourites" element={<MyFavourites />} />
      </Routes>
    </BrowserRouter>
  );
}
