@extends('layouts.admin')

@section('title', 'Citizen Validations')

@section('content')
    @if ($errors->any())
        <p>{{ $errors->first() }}</p>
    @endif
    <table>
        <thead>
            <tr>
                <th>NIK & Full Name</th>
                <th>Job Category & Position</th>
                <th>Work Experience & Reason Accepted</th>
                <th>Status</th>
                <th>Validator Notes</th>
                <th>Action</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($validations as $validation)
                <tr>
                    <td>
                        {{ $validation->user->id_card_number }}<br>
                        {{ $validation->user->name }}
                    </td>
                    <td>
                        {{ $validation->category->job_category }}<br>
                        {{ $validation->job_position }}
                    </td>
                    <td>
                        {{ $validation->work_experience ?? '-' }}<br>
                        {{ $validation->reason_accepted }}
                    </td>
                    <td>{{ $validation->status }}</td>
                    <td>
                        {{ $validation->validator_notes ?? '-' }}
                        @if ($validation->validator)
                            <br><small>by {{ $validation->validator->name }}</small>
                        @endif
                    </td>
                    <td>
                        <form action="/validations/{{ $validation->id }}" method="POST">
                            @csrf
                            @method('PUT')
                            <textarea name="validator_notes" rows="2" placeholder="Validator notes">{{ $validation->validator_notes }}</textarea><br>
                            <button type="submit" name="status" value="ACCEPTED">Approve</button>
                            <button type="submit" name="status" value="DECLINED">Decline</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
@endsection