import { BrowserRouter, Route, Routes } from "react-router-dom";
import Education from "./components/Education/Education";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import ProjectList from "./components/ProjectList/ProjectList";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {

  return (
    <BrowserRouter>
      <main className="container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<ProjectList />} />
          <Route path="/formacao" element={<Education />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  );
}

export default App;
