import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between">
        <Link to="/" className="text-2xl font-bold">
          Bedell Car Rental
        </Link>

        <div className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/cars">Cars</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;