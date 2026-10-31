import { useEffect, useState } from "react";
import Profile from "./components/Profile";
import RepoList from "./components/RepoList";
import About from "./components/About";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  function handleIsOpen() {
    setIsOpen((o) => !o);
  }

  return (
    <div>
      <Profile
        githubUrl="https://github.com/umfrancisco"
        linkedinUrl="https://www.linkedin.com/in/francisco-guitler"
      />
      {isOpen ? (
        <RepoList onOpen={handleIsOpen} data={data} loading={loading} />
      ) : (
        <About onOpen={handleIsOpen} />
      )}
    </div>
  );
}

export default App;
