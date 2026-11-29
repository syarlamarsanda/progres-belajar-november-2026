@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
    <table>
        <tr>
            <th>Total Accepted Job Applications</th>
            <td>{{ number_format($acceptedApplications) }}</td>
        </tr>
        <tr>
            <th>Total Remaining Position Quota</th>
            <td>{{ number_format($remainingQuota) }}</td>
        </tr>
        <tr>
            <th>Total Verified Citizens Awaiting Placement</th>
            <td>{{ number_format($awaitingPlacement) }}</td>
        </tr>
    </table>
@endsection