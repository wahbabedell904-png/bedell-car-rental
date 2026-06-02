import { useState } from "react";

import Layout from "../components/layout/Layout";
import CarCard from "../components/cars/CarCard";
import CarFilter from "../components/cars/CarFilter";

import carsData from "../data/cars";

function Cars() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const filteredCars = carsData.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      selectedType === "" ||
      car.type === selectedType;

    return matchesSearch && matchesType;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-12">
          Available Cars
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div>
            <CarFilter
              search={search}
              setSearch={setSearch}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />
          </div>

          {/* Cars */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredCars.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Cars;