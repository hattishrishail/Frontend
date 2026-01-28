import React from "react";
import "./Fruit.css";

const fruits = [
  { id: 1, name: "Apple", price: "₹120/kg", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Banana", price: "₹40/dozen", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Orange", price: "₹80/kg", image: "https://via.placeholder.com/150" },
  { id: 4, name: "Grapes", price: "₹90/kg", image: "https://via.placeholder.com/150" }
];

function FruitShop() {
  return (
    <div className="container">
      <h1 className="title">🍉 Fresh Fruit Shop</h1>

      <div className="fruit-grid">
        {fruits.map((fruit) => (
          <div className="fruit-card" key={fruit.id}>
            <img src={fruit.image} alt={fruit.name} />
            <h2>{fruit.name}</h2>
            <p className="price">{fruit.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Fruits;