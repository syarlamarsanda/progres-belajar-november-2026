<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title') - Kopdes Recruitment Admin</title>
    <style>
        table {
            border-collapse: collapse;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 6px 8px;
            vertical-align: top;
        }
    </style>
</head>
<body>
    <nav>
        <a href="/dashboard">Dashboard</a> |
        <a href="/vacancies">Vacancies</a> |
        <a href="/regionals">Regionals</a> |
        <a href="/validations">Validations</a> |
        <a href="/audits">Audits</a> |
        {{ auth()->user()->name }}
        <form action="/logout" method="POST" style="display: inline">
            @csrf
            <button type="submit">Logout</button>
        </form>
    </nav>

    <h1>@yield('title')</h1>

    @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    @yield('content')
</body>
</html>