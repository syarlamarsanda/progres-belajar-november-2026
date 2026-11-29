export function Loading() {
    return (
        <p className="text-center text-ink/60 py-10" role="status">
            Loading...
        </p>
    );
}

export function ErrorMessage({ message }) {
    return (
        <div
            className="mb-6 rounded-card border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert"
            role="alert"
        >
            {message}
        </div>
    );
}
