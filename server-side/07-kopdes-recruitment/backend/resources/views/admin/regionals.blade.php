@extends('layouts.admin')

@section('title', 'Regionals & Kopdes Units')

@section('content')
    <table>
        <thead>
            <tr>
                <th>Province</th>
                <th>District</th>
                <th>Village</th>
                <th>Positions</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($regionals as $regional)
                <tr>
                    <td>{{ $regional->province }}</td>
                    <td>{{ $regional->district }}</td>
                    <td>{{ $regional->village }}</td>
                    <td>
                        @forelse ($regional->vacancies as $vacancy)
                            <strong>{{ $vacancy->kopdes_name }}</strong>
                            ({{ $regional->province }} - {{ $regional->district }})
                            <ul>
                                @foreach ($vacancy->positions as $position)
                                    <li>{{ $position->position }} ({{ number_format($position->capacity) }})</li>
                                @endforeach
                            </ul>
                        @empty
                            -
                        @endforelse
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection