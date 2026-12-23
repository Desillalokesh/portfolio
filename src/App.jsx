import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Techno from "./Components/Techno";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Capabilities from "./Components/Capabilities";
import Background from "./Components/Background";
import Footer from "./Components/Footer";


const App = () => {
  return (
    // overflow-x-clip (not hidden) so the sticky navbar keeps working.
    <div className="overflow-x-clip text-white/85 antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-medium focus:text-slate-950"
      >
        Skip to content
      </a>

      <Background/>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Capabilities />
          <Techno />
          <Projects />
          <Contact />
        </main>
        <Footer/>
      </div>
    </div>
  );
};

export default App;
