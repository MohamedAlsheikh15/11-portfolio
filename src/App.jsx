import About from "./component/About/About";
import BottomNav from "./component/BottomNav/BottomNav";
import Contact from "./component/Contact/Contact";
import Footer from "./component/Footer/Footer";
import Home from "./component/Home/Home";
import Nav from "./component/Nav/Navbar";
import Projects from "./component/Projects/Projects";
import QuranButton from "./component/QuranButton";
import Services from "./component/Services/Services";
import Skills from "./component/Skills/Skills";

function App() {
  return (
    <>
      <Home />
      <Nav />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Contact />
      <Footer />
      <BottomNav />
      <QuranButton />
    </>
  );
}

export default App;
