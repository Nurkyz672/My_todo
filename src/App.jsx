import { useEffect } from "react";
import useApi from "./hooks/useApi";
import "./App.css";

const App = () => {
  const { data, error, loading, get } = useApi(
    "https://6a85d6079c451dc67a64308f.mockapi.io/",
  );

  useEffect(() => {
    get("todo");
  }, []);

  if (loading) {
    return <p className="status-text">Loading...</p>;
  }

  if (error) {
    return <p className="status-text error">Error: {error.message}</p>;
  }

  return (
    <div className="todo-container">
      <h1 className="todo-title">Todo List</h1>
      <ul className="todo-list">
        {data &&
          data.map((item) => (
            <li key={item.id} className="todo-item">
              <h3 className="todo-item-title">{item.title}</h3>
              <p className="todo-item-desc">{item.descriptions}</p>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default App;