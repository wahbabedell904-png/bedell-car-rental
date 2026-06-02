function Testimonials() {
    return (
      <section className="py-24 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Customers Say
        </h2>
  
        <div className="grid md:grid-cols-3 gap-8">
          <div className="shadow-lg rounded-xl p-6">
            <p>
              "Excellent service and amazing cars. Highly recommended!"
            </p>
  
            <h4 className="font-bold mt-4">
              John Doe
            </h4>
          </div>
  
          <div className="shadow-lg rounded-xl p-6">
            <p>
              "The booking process was smooth and fast."
            </p>
  
            <h4 className="font-bold mt-4">
              Sarah Smith
            </h4>
          </div>
  
          <div className="shadow-lg rounded-xl p-6">
            <p>
              "Affordable prices and professional support."
            </p>
  
            <h4 className="font-bold mt-4">
              Michael Brown
            </h4>
          </div>
        </div>
      </section>
    );
  }
  
  export default Testimonials;