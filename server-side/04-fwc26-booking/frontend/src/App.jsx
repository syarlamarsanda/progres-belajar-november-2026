import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import FixtureList from './pages/FixtureList.jsx';
import FixtureDetail from './pages/FixtureDetail.jsx';
import BookTicket from './pages/BookTicket.jsx';
import BookingDetail from './pages/BookingDetail.jsx';
import MyBookings from './pages/MyBookings.jsx';

export default function App() {
    return (
        <>
            <Header />
            <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
                <Routes>
                    <Route path="/" element={<FixtureList />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/fixture/:fixtureId" element={<FixtureDetail />} />
                    <Route
                        path="/fixture/:fixtureId/book"
                        element={
                            <ProtectedRoute>
                                <BookTicket />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-bookings"
                        element={
                            <ProtectedRoute>
                                <MyBookings />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/my-bookings/:bookingId"
                        element={
                            <ProtectedRoute>
                                <BookingDetail />
                            </ProtectedRoute>
                        }
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>
        </>
    );
}
