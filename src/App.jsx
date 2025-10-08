import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BlogCard } from "./components/BlogCard";
import { ProjectItem } from "./components/ProjectItem";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="w-full bg-white text-[#21243D]">
      {/* Container centralizado */}
      <div className="max-w-[1224px] mx-auto px-4 sm:px-0 lg:px-0 max-sm:px-0">
        <Header />
        <Hero />
        <BlogCard />
        <ProjectItem />
        <Footer />
      </div>
    </div>
  );
}

export default App;
