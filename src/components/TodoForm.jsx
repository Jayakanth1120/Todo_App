import React, { useState } from "react";
import { toast } from "react-toastify";

function TodoForm({ handleAddTodoList }) {
  const [value, setValue] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!value) {
      toast.warn("Please Add The Task");
      return;
    }
    handleAddTodoList(value);
    setValue("");
    toast.success("Added Task Successfully");
  };

  return (
    <div className="input-container">
      <form onSubmit={handleAdd} className="form">
        <input
          type="text"
          className="input-field"
          placeholder="Write something..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="button">Add</button>
      </form>
    </div>
  );
}

export default TodoForm;
