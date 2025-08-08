import React from "react";
import { useState } from "react";
import formStyles from "../assets/form.module.css";

const FormValue = ({ onSubmit }) => {
  const [date, setDate] = useState("");
  const [distance, setDistance] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(date, distance);
    setDate("");
    setDistance("");
  };

  return (
    <div>
      <form className={formStyles.form} onSubmit={handleSubmit}>
        <div className={formStyles.column}>
          <label htmlFor="date">Дата</label>
          <input
            type="date"
            className={formStyles.input}
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className={formStyles.column}>
          <label htmlFor="distance" className="form-label">
            Расстояние (км)
          </label>
          <input
            className={formStyles.input}
            type="number"
            step="0.1"
            id="distance"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          OK
        </button>
      </form>
      <div className={formStyles.date}>
        <p>Дата</p>
        <p>Пройдено км</p>
        <p>Действия</p>
      </div>
    </div>
  );
};

export default FormValue;
