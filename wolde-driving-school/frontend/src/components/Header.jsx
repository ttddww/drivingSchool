import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-800 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">Wolde Driving School</h1>
      <nav className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/lessons">Driving Lessons</Link>
        <Link to="/road-test">Road Test</Link>
        <Link to="/payment">Payment</Link>
        <Link to="/auth">Login</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
