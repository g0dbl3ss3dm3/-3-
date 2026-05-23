import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./App.css";

function App() {
  const [travels, setTravels] = useState([
    {
      id: 1,
      country: "Россия",
      title: "Сочи",
      description: "Море, пляж и прогулки по набережной.",
      likes: 0,
    },
    {
      id: 2,
      country: "Франция",
      title: "Париж",
      description: "Эйфелева башня, музеи и старые улицы.",
      likes: 0,
    },
    {
      id: 3,
      country: "Италия",
      title: "Рим",
      description: "Колизей, архитектура и итальянская кухня.",
      likes: 0,
    },
  ]);

  const [filter, setFilter] = useState("Все");

  const [country, setCountry] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addTravel() {
    if (country === "" || title === "" || description === "") {
      alert("Заполните все поля");
      return;
    }

    const newTravel = {
      id: Date.now(),
      country: country,
      title: title,
      description: description,
      likes: 0,
    };

    setTravels([...travels, newTravel]);

    setCountry("");
    setTitle("");
    setDescription("");
  }

  function addLike(id) {
    const updatedTravels = travels.map((travel) => {
      if (travel.id === id) {
        return {
          ...travel,
          likes: travel.likes + 1,
        };
      }

      return travel;
    });

    setTravels(updatedTravels);
  }

  const countries = ["Все", ...new Set(travels.map((travel) => travel.country))];

  const visibleTravels =
    filter === "Все"
      ? travels
      : travels.filter((travel) => travel.country === filter);

  return (
    <div className="app">
      <h1>Каталог путешествий</h1>

      <div className="block">
        <h2>Фильтр по стране</h2>

        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          {countries.map((countryName) => (
            <option key={countryName} value={countryName}>
              {countryName}
            </option>
          ))}
        </select>
      </div>

      <div className="block">
        <h2>Список путешествий</h2>

        {visibleTravels.map((travel) => (
          <div className="card" key={travel.id}>
            <h3>{travel.title}</h3>
            <p>Страна: {travel.country}</p>
            <p>Описание: {travel.description}</p>

            <button onClick={() => addLike(travel.id)}>
              Нравится: {travel.likes}
            </button>
          </div>
        ))}
      </div>

      <div className="block">
        <h2>Добавить путешествие</h2>

        <input
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          placeholder="Страна"
        />

        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Название"
        />

        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Краткое описание"
        />

        <button onClick={addTravel}>Добавить</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);