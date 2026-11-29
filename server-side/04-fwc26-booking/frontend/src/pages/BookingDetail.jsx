import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../auth.jsx';
import { useCountdown } from '../utils/useCountdown.js';
import {
    fixtureMeta,
    fixtureName,
    formatCurrency,
    formatDate,
    formatNumber,
    parseServerDate,
    statusClass,
} from '../utils/format.js';
import { ErrorMessage, Loading } from '../components/Status.jsx';
function PaymentCountdown({ expiredAt, onTimeout }) {
    const { minute, second } = useCountdown(parseServerDate(expiredAt), { onTimeout });

    return (
        <p className="text-xs text-amber-dark font-mono" role="timer" aria-live="polite">
            Pay within {minute}:{second}
        </p>
    );
}

export default function BookingDetail() {
    const { bookingId } = useParams();
    const { token, clearLogin } = useAuth();
    const navigate = useNavigate();

    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const load = useCallback(async () => {
        const result = await apiRequest('/bookings/' + bookingId, { token });

        if (result.status === 401) {
            clearLogin();
            navigate('/login');
            return;
        }
        if (result.ok) {
            setBooking(result.data.data.booking);
            setError('');
        } else {
            setError(result.data?.message || 'Failed to load booking');
        }
        setLoading(false);
    }, [bookingId, token, clearLogin, navigate]);

    useEffect(() => {
        document.title = 'Booking Details';
        load();
    }, [load]);

    useEffect(() => {
        if (!booking || booking.payment_status !== 'PENDING') {
            return;
        }
        const timer = setInterval(load, 3000);
        return () => clearInterval(timer);
    }, [booking, load]);

    if (loading) {
        return <Loading />;
    }
    if (!booking) {
        return <ErrorMessage message={error} />;
    }

    const ticket = booking.fixture_ticket;
    const fixture = ticket.fixture;

    return (
        <section id="booking-confirmation-panel" className="space-y-6">
            <div>
                <Link data-testid="back" className="hover:underline" to="/my-bookings">
                    ← My bookings
                </Link>
            </div>
            <div className="rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden">
                <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4 mb-6">
                        <div>
                            <p className="font-display text-2xl text-ink" data-testid="fixture-name">
                                {fixtureName(fixture)}
                            </p>
                            <p className="text-sm text-ink/60 mt-0.5" data-testid="fixture-meta">
                                {fixtureMeta(fixture)}
                            </p>
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                            <span
                                className={
                                    'inline-flex items-center rounded-full text-xs font-semibold px-2.5 py-1 ' +
                                    statusClass(booking.payment_status)
                                }
                                data-testid="payment-status"
                            >
                                {booking.payment_status}
                            </span>
                            {booking.payment_status === 'PENDING' && (
                                <PaymentCountdown expiredAt={booking.payment_expired_at} onTimeout={load} />
                            )}
                        </div>
                    </div>
                    <dl className="grid grid-cols-2 gap-y-3 text-sm">
                        <dt className="text-ink/50">Booking reference</dt>
                        <dd className="text-right font-mono font-semibold" data-testid="booking-reference">
                            {booking.booking_reference}
                        </dd>
                        <dt className="text-ink/50">Section</dt>
                        <dd className="text-right" data-testid="section-name">
                            {ticket.stadium_section.name}
                        </dd>
                        <dt className="text-ink/50">Quantity</dt>
                        <dd className="text-right" data-testid="quantity">
                            {formatNumber(booking.quantity)} {booking.quantity === 1 ? 'ticket' : 'tickets'}
                        </dd>
                        <dt className="text-ink/50">Booked on</dt>
                        <dd className="text-right" data-testid="booking-date">
                            {formatDate(booking.created_at)}
                        </dd>
                    </dl>
                </div>
                <div className="ticket-perforation mx-6 sm:mx-8"></div>
                <div className="p-6 sm:p-8 pt-5">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-semibold text-ink/70">Subtotal</p>
                        <p className="font-mono font-bold text-pitch" data-testid="subtotal-amount">
                            {formatCurrency(booking.subtotal_amount, booking.currency)}
                        </p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-ink/70">Service Fee (5%)</p>
                        <p className="font-mono font-bold text-pitch" data-testid="service-fee">
                            {formatCurrency(booking.service_fee, booking.currency)}
                        </p>
                    </div>
                    <div className="flex items-center justify-between mb-5 mt-4 pt-4 border-t">
                        <p className="text-xl font-semibold text-ink/70">Total</p>
                        <p className="font-mono text-2xl font-bold text-pitch" data-testid="total-amount">
                            {formatCurrency(booking.total_amount, booking.currency)}
                        </p>
                    </div>
                    <div className="barcode rounded mt-8" aria-hidden="true"></div>
                </div>
            </div>
        </section>
    );
}
