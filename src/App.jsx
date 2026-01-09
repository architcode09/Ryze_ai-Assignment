import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { appRoutes } from "./routes/AppRoutes";
import FooterHero from "./components/layout/FooterHero";    

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        
        <Header />

        <Routes>
          {appRoutes.map((route, index) => (
            <Route 
              key={index}
              path={route.path}
              element={route.element}
            />
          ))}
        </Routes>
             <FooterHero />
        <Footer />

      </div>
    </Router>
  );
}

export default App;
