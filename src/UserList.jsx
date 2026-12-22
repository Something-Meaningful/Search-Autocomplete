import React, { useState, useEffect } from "react";

export default function UserList() {
  const [Data, setData] = useState([]);
  const [isSelect, setIsSelect] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      ).then((res) => res.json());
      setData(response);
    };
    fetchData();
  }, []);

  const onChangeHandler = (id) => {
    // setIsSelect(true);
  };

  return (
    <div>
      UserList
      <h1>Display data</h1>
      <ul>
        {Data.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={isSelect.includes(item.id)}
                onChange={() => onChangeHandler(item.id)}
              />
              {item.name}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
