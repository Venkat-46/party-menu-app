import React from "react";
import { MdArrowBack } from "react-icons/md";
import "./index.css";

export default function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div className="ingredientModalOverlay">
      <div className="ingredientModal">
        {/* Header */}
        <div className="ingredientHeader">
          <button className="backBtn" onClick={onClose}>
            <MdArrowBack size={24} />
          </button>
          <h3 className="headerTitle">Ingredient list</h3>
        </div>
        {/* Scrollable Content */}
        <div className="ingredientContent">
          {/* Dish Image + Name */}
          <div className="dishPreview">
            <div className="dishText">
              <h3 className="dishTitle">{dish.name}</h3>
              <p className="dishDesc">{dish.description}</p>
            </div>
            <div className="dishImageBox">
              <img src={dish.image} alt={dish.name} />
            </div>
        </div>
          {/* Ingredients */}
          <h4 className="ingredientsHeading">Ingredients</h4>
          <p className="servings">For {dish.servings || "2 people"}</p>

          <ul className="ingredientList">
            {dish.ingredients.map((ing, idx) => (
              <li key={idx}>
                <span className="ingName">{ing.name}</span>
                <span className="ingQty">{ing.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
