import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api.get("/test/db")
      .then((response) => {
        setMessage(response.data.database);
      })
      .catch(() => {
        setMessage("Connection failed");
      });
  }, []);

  return (
    <div>
      <h1>Tokopedia Clone</h1>
      <p>Database: {message}</p>
    </div>
  );
}

export default App;