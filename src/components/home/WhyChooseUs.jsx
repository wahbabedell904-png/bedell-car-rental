import { FaCar, FaMoneyBillWave, FaHeadset } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaCar size={40} />,
      title: "Premium Vehicles",
      text: "Choose from a wide range of luxury and economy vehicles.",
    },
    {
      icon: <FaMoneyBillWave size={40} />,
      title: "Affordable Prices",
      text: "Competitive rates with no hidden charges.",
    },
    {
      icon: <FaHeadset size={40} />,
      title: "24/7 Support",
      text: "Dedicated support whenever you need assistance.",
    },
  ];

  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 text-center shadow-md"
            >
              <div className="text-blue-600 mb-4 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;