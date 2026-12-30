import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Home from "./page/Home";
import About from "./page/About";
import Student from "./page/Student";
import Contact from "./page/Contact";

import "./App.css";

function App() {
    return (
        <BrowserRouter>

            <div>

                <h1>My College Website</h1>

                {/* Navigation Menu */}

                <nav>
                    <Link to="/">Home</Link>

                    <Link to="/about">About</Link>

                    <Link to="/student">Student</Link>

                    <Link to="/contact">Contact</Link>
                </nav>

                {/* Page Routing */}

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/about"
                        element={<About />}
                    />

                    <Route
                        path="/student"
                        element={<Student />}
                    />

                    <Route
                        path="/contact"
                        element={<Contact />}
                    />

                </Routes>

            </div>

        </BrowserRouter>
    );
}

export default App;