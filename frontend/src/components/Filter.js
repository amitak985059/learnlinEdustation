import React from "react";

const Filter = ({ setCategory }) => {
  const categories = ["All", "Electronics", "Books", "Clothing"];

  return (
    <div style={{ marginBottom: "1rem" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            cursor: "pointer",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filter;
