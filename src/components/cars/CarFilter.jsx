function CarFilter({
    search,
    setSearch,
    selectedType,
    setSelectedType,
  }) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="font-bold text-xl mb-4">
          Filters
        </h2>
  
        <input
          type="text"
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />
  
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="w-full border p-3 rounded-lg"
        >
          <option value="">All Types</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Luxury">Luxury</option>
          <option value="Van">Van</option>
        </select>
      </div>
    );
  }
  
  export default CarFilter;