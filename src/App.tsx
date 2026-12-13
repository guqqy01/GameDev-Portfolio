import { Navigate, Routes, Route } from 'react-router-dom';
import Home from './pages/home/home';
import Portfolio from './pages/home/portfolio';
import About from './pages/home/about';
import Contact from './pages/home/contact';
import GamePageRouter from './components/GamePageRouter';

function App() {
    return (
        <Routes>
            {/* Home draws the header; the matching child page renders inside it */}
            <Route element={<Home />}>
                <Route path="/Home" element={<Portfolio />} />
                <Route path="/About" element={<About />} />
                <Route path="/Contact" element={<Contact />} />
            </Route>
            <Route path="/games/:gameId/:pageSlug?" element={<GamePageRouter />} />
            {/* "/" and any unknown URL go to the portfolio */}
            <Route path="*" element={<Navigate to="/Home" replace />} />
        </Routes>
    );
}

export default App;
