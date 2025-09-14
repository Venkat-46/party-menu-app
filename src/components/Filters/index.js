import React from "react";
import "./index.css";
import { FaSearch } from "react-icons/fa";

const categoryTabs = [
  { key: "STARTER", label: "Starter" },
  { key: "MAIN COURSE", label: "Main Course" },
  { key: "DESSERT", label: "Dessert" },
  { key: "SIDES", label: "Sides" }
];

export default function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  onVegOnlyChange,
  nonVegOnly,
  onNonVegOnlyChange,
  counts = {},
}) {
  return (
    <div className="filters">
      {/* Search Bar */}
      <div className="searchWrap">
        <input
          type="text"
          placeholder="Search dish for your party......"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="searchInput"
        />
        <FaSearch className="searchIcon" />
      </div>

      {/* Tabs */}
      <div className="tabs">
        {categoryTabs.map((t) => (
          <button
            key={t.key}
            className={`tab ${activeCategory === t.key ? "active" : ""}`}
            onClick={() => onCategoryChange(t.key)}
          >
            {t.label} <span className="count">{counts[t.key] || 0}</span>
          </button>
        ))}
      </div>
      {/* Toggles + Main Course Count */}
      <div className="filterSummaryRow">
         <div className="mainCourseCount">
          Main Courses Selected ({counts["MAIN COURSE"]})
        </div>

       <div className="toggles">
  <label className={`filterBtn ${vegOnly ? "active" : ""}`}>
    <input
      type="checkbox"
      checked={vegOnly}
      onChange={(e) => onVegOnlyChange(e.target.checked)}
    />
    <span className="vegSymbol"></span>
  </label>
  
  <label className={`filterBtn ${nonVegOnly ? "active" : ""}`}>
    <input
      type="checkbox"
      checked={nonVegOnly}
      onChange={(e) => onNonVegOnlyChange(e.target.checked)}
    />
    <span className="nonVegSymbol"></span>
  </label>
</div>




      </div>
    </div>
  );
}
