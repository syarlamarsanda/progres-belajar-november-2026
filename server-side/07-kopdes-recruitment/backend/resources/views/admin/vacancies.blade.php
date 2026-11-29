@extends('layouts.admin')

@section('title', 'Kopdes Vacancies')

@section('content')
    <table>
        <thead>
            <tr>
                <th>Category</th>
                <th>Kopdes Unit</th>
                <th>Region</th>
                <th>Address</th>
                <th>Status</th>
                <th>Position Quotas</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($vacancies as $vacancy)
                @php
                    $remaining = $vacancy->positions->sum('remaining_quota');
                    $total = $vacancy->positions->sum('capacity');
                @endphp
                <tr>
                    <td>{{ $vacancy->category->job_category }}</td>
                    <td>{{ $vacancy->kopdes_name }}</td>
                    <td>
                        {{ $vacancy->regional->province }},
                        {{ $vacancy->regional->district }},
                        {{ $vacancy->regional->village }}
                    </td>
                    <td>{{ $vacancy->address }}</td>
                    <td>{{ $remaining > 0 ? 'Open' : 'Full' }}</td>
                    <td>{{ number_format($remaining) }} / {{ number_format($total) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection