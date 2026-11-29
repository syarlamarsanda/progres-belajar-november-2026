const TIME_ZONE = 'Asia/Jakarta';

export function parseServerDate(value) {
    if (!value) {
        return null;
    }
    if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)) {
        return new Date(value.replace(' ', 'T') + '+07:00');
    }
    return new Date(value);
}

export function formatDate(value) {
    const date = parseServerDate(value);
    if (!date || isNaN(date.getTime())) {
        return '-';
    }

    const datePart = new Intl.DateTimeFormat('en-US', {
        timeZone: TIME_ZONE,
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    }).format(date);

    const timePart = new Intl.DateTimeFormat('en-US', {
        timeZone: TIME_ZONE,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    }).format(date);

    return datePart + ' at ' + timePart;
}

export function formatCurrency(value, currency = 'USD') {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currencyDisplay: 'code',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(value);
}

export function formatNumber(value) {
    if (value === null || value === undefined || isNaN(value)) {
        return '-';
    }
    return new Intl.NumberFormat('en-US').format(value);
}

export function fixtureName(fixture) {
    return fixture.home_team.flag + ' ' + fixture.home_team.name + ' vs ' + fixture.away_team.name + ' ' + fixture.away_team.flag;
}

export function fixtureMeta(fixture) {
    return fixture.stadium.name + ' · ' + formatDate(fixture.match_datetime);
}

export function statusClass(status) {
    if (status === 'PAID') {
        return 'bg-success/10 text-success';
    }
    if (status === 'EXPIRED') {
        return 'bg-alert/10 text-alert';
    }
    return 'bg-amber/15 text-amber-dark';
}
