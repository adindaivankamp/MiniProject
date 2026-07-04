import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPageRHF from "../views/LoginPageRHF";
import BookPageRHF from "../views/BookPageRHF";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

      <Route
          path="/"
          element={<LoginPageRHF />}
      />

      <Route
          path="/books"
          element={<BookPageRHF />}
      />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;