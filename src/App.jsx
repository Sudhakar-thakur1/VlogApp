import { BrowserRouter, Routes, Route } from "react-router-dom";

import CreatePost from "./components/CreatePost";
import EditPost from "./components/EditPost";
import Home from "./pages/Home";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/create" element={<CreatePost />} />

        <Route path="/edit/:id" element={<EditPost />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;