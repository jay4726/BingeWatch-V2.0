import React, { useEffect, useState, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import AOS from 'aos';
import LoadingSpinner from './common/LoadingSpinner';
import ErrorBoundary from './common/ErrorBoundary';
import Header from './pages/Common Page/Header';
import Footer from './pages/Common Page/Footer';
import Error from './pages/Common Page/Error';
import ScrollToTopOnRouteChange from './ScrollToTopOnRouteChange';
import PrivateRoute from './PrivateRoute';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'swiper/swiper-bundle.css';
import './assets/css/Style.css';
import './assets/css/responsive.css';
import 'aos/dist/aos.css';

// Lazy load components for code splitting
const Login = React.lazy(() => import('./pages/Login-Signup/Login'));
const Signup = React.lazy(() => import('./pages/Login-Signup/Singup'));
const Home = React.lazy(() => import('./pages/Home'));
const MoviesPage = React.lazy(() => import('./pages/MoviesPage'));
const Subscription = React.lazy(() => import('./pages/Subscription'));
const Support = React.lazy(() => import('./pages/Support'));
const MovieOpenPage = React.lazy(() => import('./pages/MovieOpenPage'));
const Payment = React.lazy(() => import('./pages/Payment'));

function Main() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
    });

    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      setIsAuthenticated(true);
    }
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTopOnRouteChange />
        <Header />
        <Suspense fallback={<LoadingSpinner fullScreen={true} />}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected Routes */}
            <Route path="/" element={<PrivateRoute element={<Home />} />}/>
            <Route path="/movies-shows" element={<PrivateRoute element={<MoviesPage />} />} />
            <Route path="/support" element={<PrivateRoute element={<Support />} />} />
            <Route path="/subscriptions" element={<PrivateRoute element={<Subscription />} />} />
            <Route path="/movie-show/:title" element={<PrivateRoute element={<MovieOpenPage />} />} />
            <Route path="/Payment-Page" element={<PrivateRoute element={<Payment />} />} />
            
            {/* Fallback/Error Route */}
            <Route path="*" element={<Error />} />
          </Routes>
        </Suspense>
        {isAuthenticated && <Footer />}
      </Router>
    </ErrorBoundary>
  );
}

export default Main;
