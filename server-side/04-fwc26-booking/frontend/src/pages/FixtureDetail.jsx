import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { useAuth } from '../auth.jsx';
import { formatCurrency, formatDate, formatNumber } from '../utils/format.js';
import { ErrorMessage, Loading } from '../components/Status.jsx';

export default function FixtureDetail() {
    const { fixtureId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [fixture, setFixture] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'Fixture Details';

        async function load() {
            const result = await apiRequest('/fixtures/' + fixtureId);
            if (result.ok) {
                setFixture(result.data.data.fixture);
            } else {
                setError(result.data?.message || 'Failed to load fixture');
            }
            setLoading(false);
        }
        load();
    }, [fixtureId]);

    function handleBook(event) {
        event.preventDefault();
        const bookPath = '/fixture/' + fixtureId + '/book';

        if (!user) {
            navigate('/login', { state: { from: bookPath } });
            return;
        }
        navigate(bookPath);
    }

    if (loading) {
        return <Loading />;
    }
    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <div id="detail-content">
            <section className="rounded-card bg-pitch text-floodlight px-6 sm:px-10 py-8 sm:py-10 shadow-ticket">
                <p
                    className="font-mono uppercase tracking-[0.2em] text-amber text-center mb-6"
                    data-testid="fixture-stage"
                >
                    {fixture.stage}
                </p>
                <div className="flex items-center justify-center gap-6 sm:gap-12">
                    <div className="text-center flex-1">
                        <div
                            data-testid="home-team-flag"
                            className="mx-auto mb-3 h-16 w-16 rounded-full bg-floodlight/10 flex items-center justify-center font-display text-4xl"
                        >
                            {fixture.home_team.flag}
                        </div>
                        <p className="font-display text-2xl sm:text-3xl" data-testid="home-team-name">
                            {fixture.home_team.name}
                        </p>
                    </div>
                    <p className="font-display text-3xl sm:text-4xl text-amber">VS</p>
                    <div className="text-center flex-1">
                        <div
                            data-testid="away-team-flag"
                            className="mx-auto mb-3 h-16 w-16 rounded-full bg-floodlight/10 flex items-center justify-center font-display text-4xl"
                        >
                            {fixture.away_team.flag}
                        </div>
                        <p className="font-display text-2xl sm:text-3xl" data-testid="away-team-name">
                            {fixture.away_team.name}
                        </p>
                    </div>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8 text-sm text-floodlight/80">
                    <p className="flex items-center gap-2">
                        <span data-testid="stadium-name">{fixture.stadium.name}</span>
                    </p>
                    <p className="flex items-center gap-2">
                        <span data-testid="match-datetime">{formatDate(fixture.match_datetime)}</span>
                    </p>
                </div>
            </section>

            <section className="mt-10">
                <h2 className="font-display text-3xl text-pitch mb-1">Choose your section</h2>
                <p className="text-sm text-ink/60 mb-6">
                    Prices are per ticket. Remaining seats update live as fans book.
                </p>
                <div id="ticket-sections-list" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {fixture.fixture_tickets.map((ticket) => {
                        const soldOut = ticket.remaining_quota <= 0;

                        return (
                            <div
                                key={ticket.id}
                                className={
                                    'ticket-section-card rounded-card border border-chalkline bg-white p-5 flex items-center justify-between gap-4' +
                                    (soldOut ? ' opacity-50' : '')
                                }
                                data-section-id={ticket.stadium_section.name}
                                data-testid="fixture-ticket-item"
                            >
                                <div>
                                    <p className="font-display text-xl text-ink" data-testid="section-name">
                                        {ticket.stadium_section.name}
                                    </p>
                                    {soldOut ? (
                                        <p data-testid="quota-left" className="text-xs text-alert mt-0.5 font-semibold">
                                            Sold out
                                        </p>
                                    ) : (
                                        <p data-testid="quota-left" className="text-xs text-ink/50 mt-0.5">
                                            <span data-field="section-quota">{formatNumber(ticket.remaining_quota)}</span>{' '}
                                            seats left
                                        </p>
                                    )}
                                </div>
                                <div className="text-right">
                                    <p className="font-mono text-lg font-semibold text-pitch" data-testid="ticket-price">
                                        {formatCurrency(ticket.price, ticket.currency)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-8 flex justify-end">
                    <a
                        id="book-now-btn"
                        href={'/fixture/' + fixtureId + '/book'}
                        onClick={handleBook}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-6 py-3 text-sm font-semibold text-ink hover:bg-amber-dark transition-colors"
                    >
                        Book tickets
                    </a>
                </div>
            </section>
        </div>
    );
}
