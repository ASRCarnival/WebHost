import { 
  BrowserRouter,
  Routes,
  Route,
} from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import BlogPostsPage from "./pages/BlogPostsPage";
import IndividualPostPage from "./pages/IndividualPostPage";
import ContactPage from "./pages/ContactPage";

function App() {
  return (
    <BrowserRouter>
      <div id="home" className="page-background">
        <div className="page-layout">
          <Navbar />

          <div className="page-frame">
            <main className="container">

              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />

                <Route
                  path="/posts"
                  element={
                    <ProtectedRoute>
                      <BlogPostsPage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/posts/:postId"
                  element={
                    <ProtectedRoute>
                      <IndividualPostPage />
                    </ProtectedRoute>
                  }
                />

                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<h1>Page Not Found</h1>} />
              </Routes>
            </main>

            <Footer />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;