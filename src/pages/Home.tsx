import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <div className="h-screen">

      <h1>Home</h1>
      <p>Welcome to Focus.</p>
      <Link to="/about">Go to About</Link>
      </div>
    </main>
  );
}
