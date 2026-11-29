<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Login</title>
        <script src="{{ asset('js/tailwindcss.js') }}"></script>
        <style>
            body {
                font-family: Verdana, Geneva, sans-serif;
            }
        </style>
    </head>
    <body
        class="bg-white text-black antialiased text-sm min-h-screen flex items-center justify-center px-4"
    >
        <div class="w-full max-w-sm border border-black p-8">
            <div class="text-center mb-8">
                <h1 class="text-base font-bold tracking-widest uppercase mb-1">
                    FWC26 Admin
                </h1>
            </div>

            @if ($errors->any())
                <div class="border border-black p-2 mb-4 text-xs" role="alert">
                    {{ $errors->first() }}
                </div>
            @endif

            <form
                action="{{ route('login.submit') }}"
                method="POST"
                class="space-y-4"
            >
                @csrf

                <div>
                    <label
                        for="email"
                        class="block text-xs uppercase tracking-wider mb-1 font-bold"
                        >Email Address</label
                    >
                    <input
                        type="email"
                        name="email"
                        id="email"
                        data-testid="email"
                        required
                        autofocus
                        class="w-full border border-black p-2 bg-white text-black focus:outline-none focus:bg-black focus:text-white transition-colors duration-150"
                        value="{{ old('email') }}"
                    />
                </div>

                <div>
                    <div class="flex justify-between items-center mb-1">
                        <label
                            for="password"
                            class="block text-xs uppercase tracking-wider font-bold"
                            >Password</label
                        >
                    </div>
                    <input
                        type="password"
                        name="password"
                        id="password"
                        data-testid="password"
                        required
                        class="w-full border border-black p-2 bg-white text-black focus:outline-none focus:bg-black focus:text-white transition-colors duration-150"
                    />
                </div>

                <div class="pt-2">
                    <button
                        type="submit"
                        class="w-full bg-black text-white py-2.5 text-xs uppercase tracking-widest font-bold border border-black hover:bg-white hover:text-black transition-colors duration-200"
                    >
                        Sign In
                    </button>
                </div>
            </form>
        </div>
    </body>
</html>
