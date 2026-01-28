import React from "react";
 import "./App.css"

const FoodMenu = () => {
   const menuItems = [
    { id: 1, name: "Veg Biryani", price: "₹200", category: "Veg"},
    { id: 2, name: "Chicken Biryani", price: "₹380", category: "Non-Veg" },
    { id: 3, name: "Masala Dosa", price: "₹60", category: "Veg"},
    { id: 4, name: "Paneer Butter Masala", price: "₹180", category: "Veg" },
    { id: 5, name: "Fish Fry", price: "₹250", category: "Non-Veg" },
    { id: 6, name: "chikan Fry", price: "₹240", category: "Non-Veg" },
    { id: 7, name: "chapati/Roti", price: "₹50", category: "Non-Veg" },
    { id: 8, name: "paneer pakoda", price: "₹160", category: "Non-Veg" }, 
   ]

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🍴 Food Menu</h2>

      <div style={styles.menuList}>
        {menuItems.map((item) => (
          <div key={item.id} style={styles.card}>
            <h3>{item.name}</h3>
            <p>Category: {item.category}</p>
            <p style={styles.price}>{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};


export default FoodMenu
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
  },
  title: {
    textAlign: "center",
  }
}