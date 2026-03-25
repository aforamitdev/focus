import { init_timer_event } from "@/commands/turai/timer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <div className="h-screen">

      <h1>Home</h1>
      <p>Welcome to Focus.</p>
      <Button onClick={init_timer_event}>INTI EVENT </Button>
      <Link to="/about">Go to About</Link>
      </div>
    </main>
  );
}
