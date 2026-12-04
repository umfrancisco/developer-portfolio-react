import { BrowserRouter, Route, Routes } from "react-router-dom";
import Contact from "./components/Contact/Contact";
import Education from "./components/Education/Education";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import ProjectList from "./components/ProjectList/ProjectList";
import MoreAboutMe from "./components/MoreAboutMe/MoreAboutMe";

function App() {

  return (
    <BrowserRouter>
      <main className="container">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<ProjectList />} />
          <Route path="/mais-sobre" element={<MoreAboutMe />} />
          <Route path="/formacao" element={<Education />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
        <Footer />
      </main>
    </BrowserRouter>
  );
}

export default App;
