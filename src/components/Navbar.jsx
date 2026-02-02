import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-accent font-semibold"
      : "text-gray-200 hover:text-accent transition-colors duration-300";

  return (
    <nav className="bg-primary px-6 py-4 shadow-lg rounded-b-3xl">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-white tracking-wide"
        >
          Stay<span className="text-accent">React</span>
        </NavLink>

        {/* Links */}
        <ul className="flex gap-6 items-center">
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/listings" className={linkClass}>
              Listings
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>

          {/* Login Button */}
          <li>
            <NavLink
              to="/login"
              className="
                px-6 py-2 rounded-full font-semibold
                text-primary bg-accent
                transition-all duration-500
                hover:bg-gradient-to-l
                hover:from-sky-300 hover:to-accent
                hover:shadow-lg hover:-translate-y-0.5
              "
            >
              Login
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}
