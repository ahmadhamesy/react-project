import React, { useState } from "react";
import { useMenu } from "../context/MenuContext";

function ManageMenu() {
  const { sortedMenu, addDish, updateDish, deleteDish, sortOrder, toggleSort } = useMenu();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !category) return alert("Please fill all fields");

    if (editingId) {
      updateDish(editingId, { name, price, category });
      setEditingId(null);
    } else {
      addDish({ name, price, category });
    }

    setName("");
    setPrice("");
    setCategory("");
  };

  const handleEdit = (dish) => {
    setEditingId(dish.id);
    setName(dish.name);
    setPrice(dish.price);
    setCategory(dish.category);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this dish?")) {
      deleteDish(id);
    }
  };

  return (
    <div>
      <h2 className="mb-4 text-center">Manage Menu</h2>
      <form onSubmit={handleSubmit} className="row g-3 justify-content-center mb-4">
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Dish name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Main">Main</option>
            <option value="Drink">Drink</option>
            <option value="Dessert">Dessert</option>
          </select>
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100">
            {editingId ? "Save Dish" : "Add Dish"}
          </button>
        </div>
      </form>
      <div className="text-center mb-3">
        <button className="btn btn-secondary" onClick={toggleSort}>
          Sort: {sortOrder === "asc" ? "A → Z" : "Z → A"}
        </button>
      </div>
      {sortedMenu.length === 0 ? (
        <p className="text-center text-muted">No dishes available.</p>
      ) : (
        <table className="table table-bordered table-striped text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price ($)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedMenu.map((dish) => (
              <tr key={dish.id}>
                <td>{dish.name}</td>
                <td>{dish.category}</td>
                <td>{dish.price}</td>
                <td>
                  <button
                    onClick={() => handleEdit(dish)}
                    className="btn btn-sm btn-warning me-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(dish.id)}
                    className="btn btn-sm btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManageMenu;
