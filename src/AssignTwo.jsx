import React, { useEffect, useState } from "react";

export default function AssignTwo() {
  const [data, setData] = useState([]);
  const [cart, setCart] = useState([]);
  const [price, setPrice] = useState(0);
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://dummyjson.com/products?limit=10")
        .then((res) => res.json())
        .catch((err) => error);
      setData(response.products);
      console.log(response.products);
    };

    fetchData();
  }, []);

  const onChangeHandler = (id) => {
    console.log(id);
    data.map((item) =>
      item.id === id ? setCart((prev) => [...prev, item]) : item,
    );

    data.map((item) => (item.id === id ? setPrice(price + item.price) : item));
  };

  const onRemoveHandler = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    data.map((item) => (item.id === id ? setPrice(price - item.price) : item));
  };
  return (
    <div>
      AssignTwo
      <h2>Product Cart</h2>
      <ul>
        {data.map((item) => (
          <>
            <li key={item.id}>{item.title}</li>
            <li>{item.price}</li>
            <button onClick={() => onChangeHandler(item.id)}>
              Add To cart
            </button>
          </>
        ))}
      </ul>
      <div>
        <h4>ITems added to cart</h4>
        <ul>
          {cart.map((item) => (
            <>
              <li>{item.title}</li>
              <li>{item.price}</li>
              <button onClick={() => onRemoveHandler(item.id)}>
                Remove item
              </button>
            </>
          ))}
          <h5>Totalprice: {price}</h5>
        </ul>
      </div>
    </div>
  );
}
