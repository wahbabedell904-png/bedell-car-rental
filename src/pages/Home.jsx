import Layout from "../components/layout/Layout";
import Hero from "../components/home/Hero";
import SearchBar from "../components/home/SearchBar";
import FeaturedCars from "../components/home/FeaturedCars";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";

function Home() {
  return (
    <Layout>
      <Hero />

      <div className="px-4">
        <SearchBar />
      </div>

      <FeaturedCars />
      <WhyChooseUs />
      <Testimonials />
    </Layout>
  );
}

export default Home;