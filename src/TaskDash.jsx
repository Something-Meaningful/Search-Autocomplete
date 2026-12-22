import React, { useEffect, useState } from "react";

export default function TaskDash() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setisLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/todos?limit=10");
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }
        const result = await response.json();
        console.log(result.todos);
        setData(result.todos);
      } catch (error) {
        console.log(error.message);
        setError(error.message);
      } finally {
        setisLoading(false);
      }
    };

    fetchData();
  }, []);

  const onChangeHandler = (id) => {
    setData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };
  return (
    <div>
      TaskDash
      {isLoading ? (
        <h3>Loading.....</h3>
      ) : (
        <ul>
          {data.map((item) => (
            <li key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => onChangeHandler(item.id)}
                />
                {item.todo}
              </label>
            </li>
          ))}
        </ul>
      )}
      <>{error && <h3>{error}</h3>}</>
    </div>
  );
}
