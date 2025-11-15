import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useEffect,
} from "react";

const MenuContext = createContext();

export function useMenu() {
  return useContext(MenuContext);
}

export function MenuProvider({ children }) {
  const [menu, setMenu] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("menu"));
    if (saved) setMenu(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem("menu", JSON.stringify(menu));
  }, [menu]);

  const addDish = (dish) => {
    setMenu([...menu, { id: Date.now(), ...dish }]);
  };

  const updateDish = (id, updatedDish) => {
    setMenu(menu.map((dish) => (dish.id === id ? { ...dish, ...updatedDish } : dish)));
  };

  const deleteDish = (id) => {
    setMenu(menu.filter((dish) => dish.id !== id));
  };

  const toggleSort = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  };

  const sortedMenu = useMemo(() => {
    return [...menu].sort((a, b) => {
      if (sortOrder === "asc") return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });
  }, [menu, sortOrder]);

  const value = {
    menu,
    sortedMenu,
    addDish,
    updateDish,
    deleteDish,
    sortOrder,
    toggleSort,
  };

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}
