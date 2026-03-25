import { Link } from "react-router-dom";

export default function About() {
  return (
    <main>
      <h1>About</h1>
      <p>This is the about page.</p>
      <Link to="/">Back to Home</Link>
    </main>
  );
}
