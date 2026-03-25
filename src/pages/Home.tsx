import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <p>Welcome to Focus.</p>
      <Link to="/about">Go to About</Link>
    </main>
  );
}
