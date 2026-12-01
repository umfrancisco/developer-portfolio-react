import RepoList from "./components/RepoList";
import About from "./components/About";
import Header from "./components/Header";

function App() {

  return (
    <main className="container">
      <Header />
      <About />
      <RepoList />
    </main>
  );
}

export default App;
