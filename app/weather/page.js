"use client";

import { useEffect, useState } from "react";

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      const url = "https://fakestoreapi.com/products";
      const res = await fetch(url);
      const data = await res.json();
      setWeather(data);
    }

    fetchWeather();
  }, []);

  if (!weather) return <p>Loading...</p>;

  return (
    <div>
      {weather.map((w)=>{
        return (
        <div key={w.id}>
        <p>-------------------</p>
        <p>title:{w.title}</p>
        <p>Price:{w.price}</p>
        <p>Description:{w.description}</p>
        <p>Category:{w.category}</p>
        <p>rate:{w?.rating?.rate}</p>
        <p>count:{w?.rating?.count}</p>
        
        </div>
        )
      })}
    </div>
  );
}
