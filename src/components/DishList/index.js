import React from "react";
import DishCard from "../DishCard";
import "./index.css";

export default function DishList({
  dishes,
  onAddDish,
  onRemoveDish,
  selectedDishes,
  onViewIngredients
}) {
  if (dishes.length === 0) {
    return <div className="noResults">No dishes found.</div>;
  }

  return (
    <div className="dishList">
      {dishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          onAddDish={onAddDish}
          onRemoveDish={onRemoveDish}
          isSelected={selectedDishes.includes(dish.id)}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </div>
  );
}
