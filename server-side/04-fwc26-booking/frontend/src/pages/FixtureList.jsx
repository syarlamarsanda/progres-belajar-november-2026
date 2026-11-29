import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api.js';
import { formatDate } from '../utils/format.js';
import { ErrorMessage, Loading } from '../components/Status.jsx';

export default function FixtureList() {
    const [fixtures, setFixtures] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        document.title = 'Fixtures';

        async function load() {
            const result = await apiRequest('/fixtures');
            if (result.ok) {
                setFixtures(result.data.data.fixtures);
            } else {
                setError(result.data?.message || 'Failed to load fixtures');
            }
            setLoading(false);
        }
        load();
    }, []);

    return (
        <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
                <div>
                    <h1 className="font-display text-4xl sm:text-5xl text-pitch">Fixtures</h1>
                </div>
            </div>

            {loading && <Loading />}
            {error && <ErrorMessage message={error} />}

            <div id="fixtures-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {fixtures.map((fixture) => (
                    <article
                        key={fixture.id}
                        data-testid="fixture-card"
                        className="fixture-card group rounded-card border border-chalkline bg-white shadow-ticket overflow-hidden flex flex-col"
                    >
                        <div className="p-5">
                            <div className="flex items-center justify-between mb-4">
                                <span
                                    className="font-mono text-[11px] uppercase tracking-wider text-pitch/70 bg-pitch-50 px-2 py-1 rounded"
                                    data-testid="fixture-stage"
                                >
                                    {fixture.stage}
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex-1 text-center">
                                    <p className="font-display text-xl text-ink" data-testid="home-team">
                                        {fixture.home_team.flag} {fixture.home_team.code}
                                    </p>
                                </div>
                                <span className="font-display text-lg text-amber-dark px-1">VS</span>
                                <div className="flex-1 text-center">
                                    <p className="font-display text-xl text-ink" data-testid="away-team">
                                        {fixture.away_team.code} {fixture.away_team.flag}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="ticket-perforation mx-5"></div>
                        <div className="p-5 flex-1 flex flex-col gap-2 text-sm text-ink/70">
                            <p className="flex items-center gap-2">
                                <span data-testid="stadium-name">{fixture.stadium.name}</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <span data-testid="match-datetime">{formatDate(fixture.match_datetime)}</span>
                            </p>
                        </div>
                        <div className="px-5 pb-5">
                            <Link
                                data-testid="view-details"
                                className="block w-full text-center rounded-lg bg-pitch px-4 py-2.5 text-sm font-semibold text-floodlight hover:bg-pitch-light transition-colors"
                                to={'/fixture/' + fixture.id}
                            >
                                View details
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}
