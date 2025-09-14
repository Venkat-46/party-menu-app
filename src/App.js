import React, { useState, useMemo } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import "./App.css";
import dishesData from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";

function App() {
  // 1. State variables
  const [selectedCategory, setSelectedCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]); // array of ids
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);
  const [nonVegOnly, setNonVegOnly] = useState(false);

  // compute counts per category (for showing in tabs)
  const countsPerCategory = useMemo(() => {
    const map = { "STARTER": 0, "MAIN COURSE": 0, "DESSERT": 0, "SIDES": 0 };
    selectedDishes.forEach((id) => {
      const d = dishesData.find((x) => x.id === id);
      if (d) map[d.mealType] = (map[d.mealType] || 0) + 1;
    });
    return map;
  }, [selectedDishes]);

  // 3. Filtering logic
const filteredDishes = useMemo(() => {
  const term = searchTerm.trim().toLowerCase();
  return dishesData.filter((d) => {
    if (d.mealType !== selectedCategory) return false;
    if (vegOnly && d.type !== "VEG") return false;
    if (nonVegOnly && d.type !== "NON-VEG") return false;
    if (term && !d.name.toLowerCase().includes(term)) return false;
    return true;
  });
}, [selectedCategory, searchTerm, vegOnly, nonVegOnly]);

  // handlers
  function handleAddDish(id) {
    setSelectedDishes((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function handleRemoveDish(id) {
    setSelectedDishes((prev) => prev.filter((x) => x !== id));
  }

  function handleViewIngredients(dish) {
    setCurrentDish(dish);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setCurrentDish(null);
  }

  const totalSelected = selectedDishes.length;

  return (
    <div className="app">
      <div className="container">
       <Filters
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  vegOnly={vegOnly}
  onVegOnlyChange={setVegOnly}
  nonVegOnly={nonVegOnly}
  onNonVegOnlyChange={setNonVegOnly}
  counts={countsPerCategory}
/>

       <div className="summaryBar">
          <div className="totalCount">
            <p className="totalText">Total Dish Selected: <strong>{totalSelected}</strong></p>
            <MdOutlineKeyboardArrowRight className="arrowStyle"/>
          </div>
          <button className="continueBtn">Continue</button> 
        </div>


        <div className="sectionTitle">
          <h2>{dishesData.find(d => d.mealType === selectedCategory)?.categoryName || selectedCategory}</h2>
        </div>

        <DishList
          dishes={filteredDishes}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          selectedDishes={selectedDishes}
          onViewIngredients={handleViewIngredients}
        />
      </div>

      {isModalOpen && <IngredientModal dish={currentDish} onClose={closeModal} />}
    </div>
  );
}

export default App;
