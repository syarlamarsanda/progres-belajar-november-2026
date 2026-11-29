import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../auth.jsx';
import { fixtureMeta, fixtureName, formatCurrency, formatNumber } from '../utils/format.js';
import { ErrorMessage, Loading } from '../components/Status.jsx';

export default function BookTicket() {
    const { fixtureId } = useParams();
    const { token, clearLogin } = useAuth();
    const navigate = useNavigate();

    const [fixture, setFixture] = useState(null);
    const [ticketId, setTicketId] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'Book a Ticket';

        async function load() {
            const result = await apiRequest('/fixtures/' + fixtureId);
            if (result.ok) {
                const data = result.data.data.fixture;
                setFixture(data);

                const available = data.fixture_tickets.find((ticket) => ticket.remaining_quota > 0);
                setTicketId(String((available || data.fixture_tickets[0]).id));
            } else {
                setError(result.data?.message || 'Failed to load fixture');
            }
            setLoading(false);
        }
        load();
    }, [fixtureId]);

    if (loading) {
        return <Loading />;
    }
    if (!fixture) {
        return <ErrorMessage message={error} />;
    }

    const selectedTicket = fixture.fixture_tickets.find((ticket) => String(ticket.id) === ticketId);
    const maxQuantity = selectedTicket ? selectedTicket.remaining_quota : 0;
    const subtotal = selectedTicket ? selectedTicket.price * quantity : 0;
    const serviceFee = subtotal * 0.05;
    const total = subtotal + serviceFee;
    const currency = selectedTicket ? selectedTicket.currency : 'USD';

    function changeQuantity(value) {
        let next = parseInt(value, 10);
        if (isNaN(next) || next < 1) {
            next = 1;
        }
        if (maxQuantity > 0 && next > maxQuantity) {
            next = maxQuantity;
        }
        setQuantity(next);
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setSubmitting(true);
        setError('');

        const result = await apiRequest('/bookings', {
            method: 'POST',
            token,
            body: { fixture_ticket_id: Number(ticketId), quantity },
        });

        setSubmitting(false);

        if (result.status === 401) {
            clearLogin();
            navigate('/login');
            return;
        }
        if (!result.ok) {
            setError(result.data?.message || 'Booking failed');
            return;
        }
        navigate('/my-bookings/' + result.data.data.booking.id);
    }

    return (
        <section id="booking-form-panel" data-state="selecting" className="space-y-6">
            <div>
                <h1 className="font-display text-4xl text-pitch">Select your ticket</h1>
            </div>

            {error && <ErrorMessage message={error} />}

            <div className="rounded-card border border-chalkline bg-white p-4 flex items-center justify-between gap-4 text-sm">
                <div>
                    <p className="font-display text-lg text-ink" data-testid="team">
                        {fixtureName(fixture)}
                    </p>
                    <p className="text-ink/60" data-testid="fixture-meta">
                        {fixtureMeta(fixture)}
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit}
                className="rounded-card border border-chalkline bg-white shadow-ticket p-6 sm:p-8 space-y-6"
            >
                <div>
                    <label htmlFor="section" className="block text-sm font-semibold text-ink mb-1.5">
                        Ticket section
                    </label>
                    <select
                        id="section"
                        data-testid="select-ticket"
                        name="section"
                        value={ticketId}
                        onChange={(event) => {
                            setTicketId(event.target.value);
                            setQuantity(1);
                        }}
                        className="w-full rounded-lg border border-chalkline bg-floodlight px-3.5 py-2.5 text-sm text-ink focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
                    >
                        {fixture.fixture_tickets.map((ticket) => (
                            <option key={ticket.id} value={ticket.id} data-price={ticket.price}>
                                {ticket.stadium_section.name} — {formatCurrency(ticket.price, ticket.currency)} (
                                {formatNumber(ticket.remaining_quota)} left)
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="quantity" className="block text-sm font-semibold text-ink mb-1.5">
                        Number of tickets
                    </label>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            id="qty-decrease"
                            aria-label="Decrease quantity"
                            className="h-10 w-10 rounded-lg border border-chalkline text-lg font-semibold text-pitch hover:bg-chalkline/40 transition-colors"
                            data-testid="qty-decrease"
                            onClick={() => changeQuantity(quantity - 1)}
                        >
                            −
                        </button>
                        <input
                            id="quantity"
                            min="1"
                            max={maxQuantity || undefined}
                            className="w-20 text-center rounded-lg border border-chalkline bg-floodlight px-3 py-2.5 text-sm font-mono focus:border-pitch focus:ring-2 focus:ring-pitch/15 outline-none transition-colors"
                            data-testid="quantity"
                            type="number"
                            name="quantity"
                            value={quantity}
                            onChange={(event) => changeQuantity(event.target.value)}
                        />
                        <button
                            type="button"
                            id="qty-increase"
                            aria-label="Increase quantity"
                            className="h-10 w-10 rounded-lg border border-chalkline text-lg font-semibold text-pitch hover:bg-chalkline/40 transition-colors"
                            data-testid="qty-increase"
                            onClick={() => changeQuantity(quantity + 1)}
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="ticket-perforation pt-8 pb-2 space-y-3">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-ink/70">Subtotal</p>
                        <p className="font-mono font-bold text-pitch" id="subtotal" data-testid="subtotal">
                            {formatCurrency(subtotal, currency)}
                        </p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-ink/70">Service Fee (5%)</p>
                        <p className="font-mono font-bold text-pitch" id="service-fee" data-testid="service-fee">
                            {formatCurrency(serviceFee, currency)}
                        </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 mt-3 border-t">
                        <p className="text-xl font-semibold text-ink/70">Total</p>
                        <p className="font-mono text-2xl font-bold text-pitch" id="total" data-testid="total">
                            {formatCurrency(total, currency)}
                        </p>
                    </div>
                </div>

                <button
                    type="submit"
                    id="booking-submit"
                    data-testid="booking-submit"
                    disabled={submitting || maxQuantity <= 0}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-pitch px-4 py-3 text-sm font-semibold text-floodlight hover:bg-pitch-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    <span>{submitting ? 'Booking...' : maxQuantity <= 0 ? 'Sold out' : 'Confirm booking'}</span>
                </button>
            </form>
        </section>
    );
}
