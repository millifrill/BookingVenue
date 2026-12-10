import { Route, Routes, Navigate } from 'react-router-dom';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import { lazy, Suspense } from 'react';

const HOMEPAGE = lazy(() => import('./pages/HomePage'));
const VENUEPAGE = lazy(() => import('./pages/VenuePage'));
const FINDBOOKINGPAGE = lazy(() => import('./pages/FindBookingPage'));
const ADMINPAGE = lazy(() => import('./pages/AdminPage'));
const ADMINLOGINPAGE = lazy(() => import('./pages/AdminLoginPage'));
const NOTFOUNDPAGE = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <div className='app'>
      <Header />
      <main className='app-main'>
        <Suspense fallback={<>Laddar...</>}>
          <Routes>
            <Route
              path='/'
              element={<HOMEPAGE />}
            />
            <Route
              path='/venue/:id'
              element={<VENUEPAGE />}
            />
            <Route
              path='/hitta-bokning'
              element={<FINDBOOKINGPAGE />}
            />
            <Route
              path='/admin'
              element={<ADMINPAGE />}
            />
            <Route
              path='/admin/login'
              element={<ADMINLOGINPAGE />}
            />
            <Route
              path='/404'
              element={<NOTFOUNDPAGE />}
            />
            <Route
              path='*'
              element={
                <Navigate
                  to='/404'
                  replace
                />
              }
            />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
