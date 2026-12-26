import React, { useEffect, useState } from "react";

export default function Mock5() {
  const [data, setData] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://dummyjson.com/products?limit=10");

      if (!response.ok) {
        throw new Error("No data found");
      }

      const result = await response.json();
      console.log(result.products);
      setData(result.products);
      setFilteredItems(result.products);
    };

    fetchData();
  }, []);

  const OnChangeHandler = (event) => {
    var inputText = event.target.value;

    setFilteredItems(
      data.filter((item) =>
        item.title.toLowerCase().includes(inputText.toLowerCase()),
      ),
    );
  };

  const onClickHandler = (id) => {
    setData((prev) => prev.filter((key) => key.id !== id));
    setFilteredItems((prev) => prev.filter((key) => key.id !== id));
  };

  return (
    <div>
      Mock5
      <h3>PRoducts</h3>
      <label>
        <input type="text" onChange={OnChangeHandler} />
      </label>
      <ul>
        {filteredItems.map((item) => (
          <>
            <li key={item.id}>{item.title}</li>
            <li>{item.price}</li>
            <button onClick={() => onClickHandler(item.id)}>Remove</button>
          </>
        ))}
      </ul>
    </div>
  );
}
