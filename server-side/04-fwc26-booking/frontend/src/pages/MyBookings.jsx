import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../auth.jsx';
import { fixtureMeta, fixtureName, formatCurrency, formatDate, formatNumber, statusClass } from '../utils/format.js';
import { ErrorMessage, Loading } from '../components/Status.jsx';

export default function MyBookings() {
    const { token, clearLogin } = useAuth();
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'My Bookings';

        async function load() {
            const result = await apiRequest('/bookings', { token });

            if (result.status === 401) {
                clearLogin();
                navigate('/login');
                return;
            }
            if (result.ok) {
                setBookings(result.data.data.bookings);
            } else {
                setError(result.data?.message || 'Failed to load bookings');
            }
            setLoading(false);
        }
        load();
    }, [token, clearLogin, navigate]);

    return (
        <>
            <div className="mb-8">
                <h1 className="font-display text-4xl text-pitch">My bookings</h1>
            </div>

            {loading && <Loading />}
            {error && <ErrorMessage message={error} />}
            {!loading && !error && bookings.length === 0 && (
                <p className="text-ink/60">You have no bookings yet.</p>
            )}

            <div id="bookings-list" className="space-y-4">
                {bookings.map((booking) => {
                    const ticket = booking.fixture_ticket;

                    return (
                        <Link key={booking.id} to={'/my-bookings/' + booking.id} data-testid="booking-item" className="block">
                            <article className="booking-card rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden">
                                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-xs text-ink/50 mb-1" data-testid="booking-reference">
                                            {booking.booking_reference}
                                        </p>
                                        <p className="font-display text-xl text-ink" data-testid="fixture-name">
                                            {fixtureName(ticket.fixture)}
                                        </p>
                                        <p className="text-sm text-ink/60 mt-0.5" data-testid="fixture-meta">
                                            {fixtureMeta(ticket.fixture)}
                                        </p>
                                    </div>
                                    <div className="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
                                        <span
                                            className={
                                                'inline-flex items-center rounded-full text-xs font-semibold px-2.5 py-1 ' +
                                                statusClass(booking.payment_status)
                                            }
                                            data-testid="booking-status"
                                        >
                                            {booking.payment_status}
                                        </span>
                                    </div>
                                </div>
                                <div className="ticket-perforation mx-5 sm:mx-6"></div>
                                <div className="p-5 sm:p-6 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                                    <dl className="flex flex-wrap gap-x-8 gap-y-1 text-ink/70">
                                        <div className="flex gap-1.5">
                                            <dt className="text-ink/45">Section</dt>
                                            <dd data-testid="section-name">
                                                {ticket.stadium_section.name} × {formatNumber(booking.quantity)}
                                            </dd>
                                        </div>
                                        <div className="flex gap-1.5">
                                            <dt className="text-ink/45">Booked on</dt>
                                            <dd data-testid="booking-date">{formatDate(booking.created_at)}</dd>
                                        </div>
                                    </dl>
                                    <p className="font-mono text-lg font-bold text-pitch" data-testid="total-amount">
                                        {formatCurrency(booking.total_amount, booking.currency)}
                                    </p>
                                </div>
                            </article>
                        </Link>
                    );
                })}
            </div>
        </>
    );
}
