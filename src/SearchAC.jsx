import React from "react";
import Select from "react-select";

export default function SearchAC() {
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

  const options = fruits.map((fruit) => ({
    value: fruit,
    label: fruit,
  }));
  return (
    <div>
      <Select
        options={options}
        placeholder="Search fruits..."
        isSearchable
        isClearable
      />
    </div>
  );
}
