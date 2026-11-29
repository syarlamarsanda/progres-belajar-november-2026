<!doctype html>
<html lang="en" class="scroll-smooth">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>@yield('title')</title>
        <script src="{{ asset('js/tailwindcss.js') }}"></script>
        <style>
            body {
                font-family: Verdana, Geneva, sans-serif;
            }
        </style>
    </head>
    <body class="bg-white text-black antialiased text-sm">
        <div class="flex min-h-screen">
            <aside
                class="w-64 border-r border-black p-6 flex flex-col justify-between hidden md:flex"
            >
                <div>
                    <div
                        class="font-bold text-base tracking-widest uppercase mb-10 border-b border-black pb-4"
                    >
                        FWC26 Admin
                    </div>
                    <nav class="space-y-3">
                        <a
                            href="{{ route('dashboard') }}"
                            class="block uppercase tracking-wider font-bold text-xs hover:underline"
                            >Dashboard</a
                        >
                        <a
                            href="{{ route('fixtures') }}"
                            class="block uppercase tracking-wider font-bold text-xs hover:underline"
                            >Fixtures</a
                        >
                        <a
                            href="{{ route('stadiums') }}"
                            class="block uppercase tracking-wider font-bold text-xs hover:underline"
                            >Stadium List</a
                        >
                        <a
                            href="{{ route('teams') }}"
                            class="block uppercase tracking-wider font-bold text-xs hover:underline"
                            >Teams List</a
                        >
                        <a
                            href="{{ route('logout') }}"
                            data-testid="logout-trigger"
                            onclick="event.preventDefault(); document.getElementById('logout-form').submit();"
                            class="block uppercase tracking-wider font-bold text-xs hover:underline"
                            >Logout</a
                        >
                        <form id="logout-form" action="{{ route('logout') }}" method="POST" class="hidden">
                            @csrf
                        </form>
                    </nav>
                </div>
            </aside>
            <main class="flex-1 p-6 md:p-10 space-y-16 overflow-y-auto">
                @yield('content')
            </main>
        </div>
    </body>
</html>
