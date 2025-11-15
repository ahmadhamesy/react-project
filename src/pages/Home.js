import React from "react";
import { useMenu } from "../context/MenuContext";
import "../index.css"; 

function Home() {
  const { sortedMenu } = useMenu();

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 text-primary fw-bold">
         Restaurant Menu
      </h1>

      {sortedMenu.length === 0 ? (
        <p className="text-center text-muted fs-5">
          No dishes yet. Go add some from the Manage Menu page.
        </p>
      ) : (
        <div className="card shadow p-3">
          <ul className="list-group list-group-flush">
            {sortedMenu.map((dish) => (
              <li
                key={dish.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{dish.name}</strong>
                  <br />
                  <small className="text-muted">
                    Category: {dish.category}
                  </small>
                </div>
                <span className="fw-bold">${dish.price}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      
    </div>
  );
}

export default Home;
