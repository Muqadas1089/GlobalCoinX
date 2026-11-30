
import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/publiclayouts";

import Home from "./pages/homepage";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
