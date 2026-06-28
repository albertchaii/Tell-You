import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './page/Home';
import Alkitab from './page/Alkitab';
import Jadwal from './page/Jadwal';
import Contact from './page/Contact';
import './App.css';

import Gallery from './page/Gallery';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/galeri" element={<Gallery />} />
            <Route path="/jadwal" element={<Jadwal />} />
            <Route path="/alkitab" element={<Alkitab />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
