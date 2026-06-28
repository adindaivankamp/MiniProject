import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "../views/LoginPage";
import DashboardPage from "../views/DashboardPage";
import BookPage from "../views/BookPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/books" element={<BookPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;