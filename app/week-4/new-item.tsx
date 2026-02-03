"use client";
import { useState } from "react";

const NewItem = () => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [category, setCategory] = useState("Produce");
  const [nameTouched, setNameTouched] = useState(false);
  const incrementQuantity = () => {
    if (quantity < 99) {
      setQuantity(quantity + 1);
    }
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!name || name.trim().length < 2) {
      alert("Item name must be at least 2 characters long.");
      return;
    }
    const item = {
      name: name,
      quantity: quantity,
      category: category,
    };
    console.log("New Item Created:", item);
    alert(
      `Item added Successfully!\nName: ${name}\nQuantity: ${quantity}\nCategory: ${category}`,
    );

    setName("");
    setQuantity(1);
    setCategory("Produce");
    setNameTouched(false);
  };
  const isNameInvalid = nameTouched && name.trim().length < 2;

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 m-4 bg-white dark:bg-slate-900 text-slate-900 dark:text-white max-w-sm w-full rounded-xl shadow-md"
    >
      <div className="mb-4">
        <label className="text-xl font-bold mb-4">Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setNameTouched(true)}
          onFocus={() => setNameTouched(false)}
          className={`w-full p-2 rounded border ${isNameInvalid && nameTouched ? "border-red-500" : "border-slate-300"}`}
          required
        />
        {nameTouched && (
          <p className="text-red-500 text-sm mt-1">
            Name is required (min 2 characters).
          </p>
        )}
      </div>
      <div>
        <label>Quantity:</label>
        <input
          type="number"
          min="1"
          max="99"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
        />
      </div>
      <div>
        <label>Category:</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="Produce">Produce</option>
          <option value="Dairy">Dairy</option>
          <option value="Bakery">Bakery</option>
          <option value="Meat">Meat</option>
          <option value="Beverages">Beverages</option>
        </select>
      </div>
      <div>
        <button type="submit">Add Item</button>
      </div>
    </form>
  );
};
export default NewItem;
