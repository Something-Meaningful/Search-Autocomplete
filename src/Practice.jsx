import React, { useEffect, useState } from "react";

export default function Practice() {
  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
          throw new Error("HTTP error", response.status);
        }

        const result = await response.json();
        setdata(result.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const fruits = ["Apple", "Banana", "Mango", "Orange"];
  const [filteredFruits, setFilteredFruits] = useState(fruits);

  const onChangeHandle = (event) => {
    var inputText = event.target.value;

    setFilteredFruits(
      fruits.filter((item) =>
        item.toLowerCase().includes(inputText.toLowerCase()),
      ),
    );
  };

  const onInputHandler = (id) => {
    setFilteredFruits((prev) => prev.filter((item) => item.id === id));
  };

  return (
    <div>
      Practice
      <div>
        {error && <h3>{error}</h3>}
        {loading ? (
          <h3>...Loading</h3>
        ) : (
          <ul>
            {data.map((item) => (
              <li key={item.id}>{item.title}</li>
            ))}
          </ul>
        )}
      </div>
      <label>
        <input type="text" onChange={onChangeHandle} />
        Search
      </label>
      <ul>
        {filteredFruits.map((item) => (
          <>
            <li key={item}>{item}</li>
            <input type="checkbox" onChange={() => onInputHandler(item.id)} />
          </>
        ))}
      </ul>
    </div>
  );
}
