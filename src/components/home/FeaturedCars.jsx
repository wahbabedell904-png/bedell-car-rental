function FeaturedCars() {
    const cars = [
      {
        id: 1,
        name: "BMW X5",
        image:
          "https://images.unsplash.com/photo-1555215695-3004980ad54e",
        price: "$120/day",
      },
      {
        id: 2,
        name: "Mercedes C-Class",
        image:
          "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
        price: "$140/day",
      },
      {
        id: 3,
        name: "Toyota Camry",
        image:
          "https://images.unsplash.com/photo-1502877338535-766e1452684a",
        price: "$75/day",
      },
    ];
  
    return (
      <section className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Vehicles
        </h2>
  
        <div className="grid md:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-56 w-full object-cover"
              />
  
              <div className="p-5">
                <h3 className="text-xl font-semibold">
                  {car.name}
                </h3>
  
                <p className="text-blue-600 font-bold mt-2">
                  {car.price}
                </p>
  
                <button className="mt-4 w-full bg-slate-900 text-white py-3 rounded-lg">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  
  export default FeaturedCars;