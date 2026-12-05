import { Navbar } from "./components/Navbar";
import { About } from "./sections/About";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className="text-slate-400 pt-14">
        <Hero/>
        <About/>
        <Projects/>
      </main>
    </div>
  );
}
