import React, { useState } from "react";

export default function Practice() {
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
