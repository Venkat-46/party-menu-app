import React, { useState } from "react";
import "./index.css";

function DishCard({
  dish,
  onAddDish,
  onRemoveDish,
  isSelected,
  onViewIngredients
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Normal Dish Card */}
      <div className={`dishCard ${isSelected ? "selected" : ""}`}>
        {/* Left side content */}
        <div className="dishContent">
          <div className="dishHeader">
            <h3 className="dishName">{dish.name}</h3>
            <div
              className={`tag ${dish.type === "VEG" ? "vegTag" : "nonVegTag"}`}
            >
              <span className="dot"></span>
            </div>
          </div>
          <p className="dishDesc">
            {dish.description.length > 30
              ? dish.description.slice(0, 30) + "..."
              : dish.description}
              
            <button
              className="readMoreBtn"
              onClick={() => setIsModalOpen(true)}
            >
              Read More
            </button>
        
          </p>
          <button
            className="ingredientBtn"
            onClick={() => onViewIngredients(dish)}
          >
            <img src="https://res.cloudinary.com/doqmbyjuw/image/upload/v1757748666/fi_15315413_ymd60u.png" alt="ingredient" className="ingredientIcon" />
            Ingredient
          </button>
        </div>
        {/* Right side image container */}
        <div
          className="dishImgContainer"
          style={{ backgroundImage: `url(${dish.image})` }}
        >
          {!isSelected ? (
            <button className="addBtn" onClick={() => onAddDish(dish.id)}>
              Add +
            </button>
          ) : (
            <button className="removeBtn" onClick={() => onRemoveDish(dish.id)}>
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Bottom Modal */}
      {isModalOpen && (
        <div className="dishModalOverlay" onClick={() => setIsModalOpen(false)}>
          <div
            className="dishModal"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            <div className="dishImageContainer">
              <img src={dish.image} alt={dish.name} className="modalDishImage"/>
            </div>
            <div className="modalHeader">
              <div className="modalNameAndTag">
                <h2>{dish.name}</h2>
              <div
                className={`tag ${dish.type === "VEG" ? "vegTag" : "nonVegTag"}`}
              >
                <span className="dot"></span>
              </div>
              </div>
              <div className="modalFooter">
                {!isSelected ? (
                  <button className="addBtn" onClick={() => onAddDish(dish.id)}>
                    Add +
                  </button>
                ) : (
                  <button className="removeBtn" onClick={() => onRemoveDish(dish.id)}>
                    Remove
                  </button>
                )}
            </div>
            </div>
            <div className="modalBody">
              <p><span style={{fontWeight:"bold"}}>{dish.categoryName}</span> {dish.description}</p>
              <button
                className="ingredientBtn"
                onClick={() => onViewIngredients(dish)}
              >
                <img src="https://res.cloudinary.com/doqmbyjuw/image/upload/v1757748666/fi_15315413_ymd60u.png" alt="ingredient" className="ingredientIcon" />
                Ingredient
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DishCard;
