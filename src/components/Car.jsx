import { useState } from "react";

export default function Cars() {
  const [cars] = useState([
    {
      brand: "Toyota",
      model: "Corolla",
      year: 2022,
    },
    {
      brand: "Honda",
      model: "Civic",
      year: 2023,
    },
    {
      brand: "BMW",
      model: "X5",
      year: 2024,
    },
  ]);

  return (
    <div>
      {cars.map((car, index) => (
        <div key={index}>
          <h2>{car.brand}</h2>
          <p>{car.model}</p>
          <p>{car.year}</p>
        </div>
      ))}
    </div>
  );
}
