import React, { useEffect, useState } from "react";

export default function Mock4() {
  const url = "https://jsonplaceholder.typicode.com/users";

  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await fetch(url);

        if (!result.ok) {
          throw new Error("Data not found");
        }

        const response = await result.json();

        console.log("response", response);

        setData(response);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(true);
      }
    };

    fetchData();
  }, []);

  const onChangeHandler = () => {};

  const onClickHandler = (id) => {};
  return (
    <div>
      Mock4
      <h3>Data</h3>
      {error && <h3>{error}</h3>}
      <label>
        <input type="text" onChange={onChangeHandler} />
        Search
      </label>
      {loading ? (
        <>
          <ul>
            {data.map((item) => (
              <>
                <li key={item.id}>{item.name}</li>
                <li>{item.email}</li>
                <button onClick={() => onClickHandler(item.id)}>-</button>
              </>
            ))}
          </ul>
        </>
      ) : (
        <h3>Loading data.....</h3>
      )}
      <h4>Count users: {data?.length ?? 0}</h4>
    </div>
  );
}
