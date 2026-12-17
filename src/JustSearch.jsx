import React, { useState } from "react";

export default function JustSearch() {
  const fruits = [
    "Apple",
    "Apricot",
    "Banana",
    "Blueberry",
    "Cherry",
    "Grapes",
    "Mango",
    "Orange",
    "Papaya",
    "Pineapple",
    "Strawberry",
    "Watermelon",
  ];

  const [filteredFruits, setfilteredFruits] = useState([]);

  const onChangeHandler = (event) => {
    var inputText = event.target.value;

    console.log("j=hi", event.target.value);

    setfilteredFruits(
      fruits.filter((item) => {
        return item.toLowerCase().includes(inputText.toLowerCase());
      }),
    );
  };

  return (
    <div>
      Search
      <div>
        <input type="text" onChange={onChangeHandler} />
        <ul>
          {filteredFruits.map((item) => (
            <li>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
