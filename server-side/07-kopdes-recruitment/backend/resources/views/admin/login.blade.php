<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Kopdes Recruitment Admin</title>
</head>
<body>
    <h1>Admin / Validator Login</h1>
    <form action="/login" method="POST">
        @csrf
        <p>
            <label for="id_card_number">ID Card Number (NIK)</label><br>
            <input type="text" id="id_card_number" name="id_card_number" value="{{ old('id_card_number') }}">
            @error('id_card_number')
                <br><small>{{ $message }}</small>
            @enderror
        </p>
        <p>
            <label for="password">Password</label><br>
            <input type="password" id="password" name="password">
            @error('password')
                <br><small>{{ $message }}</small>
            @enderror
        </p>
        <button type="submit">Login</button>
    </form>
</body>
</html>