@extends('layouts.admin')

@section('title', 'Citizen Feedback & Anti-Fictive Audits')

@section('content')
    @if ($errors->any())
        <p>{{ $errors->first() }}</p>
    @endif

    <h2>Kopdes Verification Status</h2>
    <table>
        <thead>
            <tr>
                <th>Kopdes Unit</th>
                <th>Legality Status</th>
                <th>Village Capital Realization</th>
                <th>Real Employment</th>
                <th>Auditor Notes</th>
                <th>Last Audited</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($audits as $audit)
                <tr>
                    <td>{{ $audit->vacancy->kopdes_name }}</td>
                    <td>{{ $audit->legality_status }}</td>
                    <td>Rp {{ number_format($audit->village_capital_realization) }}</td>
                    <td>{{ number_format($audit->real_employment_count) }}</td>
                    <td>{{ $audit->auditor_notes ?? '-' }}</td>
                    <td>{{ $audit->last_audited_at?->format('F j, Y \a\t g:i A') ?? '-' }}</td>
                    <td>
                        <form action="/audits/{{ $audit->id }}" method="POST">
                            @csrf
                            @method('PUT')
                            <select name="legality_status">
                                @foreach (['VERIFIED_ACTIVE', 'UNDER_INVESTIGATION', 'SUSPENDED_FICTIVE'] as $status)
                                    <option value="{{ $status }}" @selected($audit->legality_status === $status)>{{ $status }}</option>
                                @endforeach
                            </select><br>
                            <textarea name="auditor_notes" rows="2" placeholder="Auditor notes">{{ $audit->auditor_notes }}</textarea><br>
                            <button type="submit">Update Status</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <h2>Citizen Feedback</h2>
    <table>
        <thead>
            <tr>
                <th>Kopdes Unit</th>
                <th>Citizen</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Official Response</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($feedbacks as $feedback)
                <tr>
                    <td>{{ $feedback->vacancy->kopdes_name }}</td>
                    <td>{{ $feedback->is_anonymous ? 'Anonymous' : $feedback->user->name }}</td>
                    <td>{{ $feedback->rating }} / 5</td>
                    <td>{{ $feedback->comment }}</td>
                    <td>{{ $feedback->admin_response ?? '-' }}</td>
                    <td>
                        <form action="/feedbacks/{{ $feedback->id }}/response" method="POST">
                            @csrf
                            @method('PUT')
                            <textarea name="admin_response" rows="2" placeholder="Official response">{{ $feedback->admin_response }}</textarea><br>
                            <button type="submit">Post Response</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <h2>Whistleblower Report Tickets</h2>
    <table>
        <thead>
            <tr>
                <th>Reference</th>
                <th>Kopdes Unit</th>
                <th>Reporter</th>
                <th>Issue Type</th>
                <th>Chronology</th>
                <th>Status</th>
                <th>Submitted</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($reports as $report)
                <tr>
                    <td>{{ $report->report_reference }}</td>
                    <td>{{ $report->vacancy->kopdes_name }}</td>
                    <td>{{ $report->user->name }}</td>
                    <td>{{ $report->issue_type }}</td>
                    <td>{{ $report->chronology }}</td>
                    <td>{{ $report->status }}</td>
                    <td>{{ $report->created_at->timezone('Asia/Jakarta')->format('F j, Y \a\t g:i A') }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="7">No reports yet.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection