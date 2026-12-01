import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import Header from "./components/Header/Header";

function App() {

  return (
    <BrowserRouter>
      <main className="container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<p>projetos</p>} />
          <Route path="/formacao" element={<p>formacao</p>} />
          <Route path="/contato" element={<p>contato</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
