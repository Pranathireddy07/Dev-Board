import Navbar from "./components/Navbar";
import GreetingCard from "./components/GreetingCard";
import SkillsSection from "./components/SkillsSection";
import QuoteBox from "./components/QuoteBox";
import TaskManager from "./components/TaskManager";
import "./App.css";

const skills = [
  { name: "HTML", level: 85, color: "danger" },
  { name: "CSS", level: 75, color: "warning" },
  { name: "Bootstrap", level: 70, color: "info" },
  { name: "JavaScript", level: 65, color: "primary" },
  { name: "React", level: 50, color: "success" },
];

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container py-4">
        <GreetingCard name="Your Name" />

        <div className="row g-3 mb-4">
          <div className="col-md-7">
            <SkillsSection skills={skills} />
          </div>
          <div className="col-md-5">
            <QuoteBox />
          </div>
        </div>

        <TaskManager />
      </div>
    </div>
  );
}