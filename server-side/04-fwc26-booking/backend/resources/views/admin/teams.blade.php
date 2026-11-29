@extends('layouts.admin')

@section('title', 'Teams')

@section('content')
    <section id="teams" class="space-y-6 scroll-mt-10 mb-20">
        <div class="border-b border-black pb-3">
            <h2 class="text-lg font-bold uppercase tracking-tight">
                Teams
            </h2>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            @foreach ($teams as $team)
                <div data-testid="team-item" class="border border-black p-4 flex flex-col items-center justify-center text-center space-y-2">
                    <span data-testid="team-flag" class="text-3xl" title="{{ $team->name }} Flag">{{ $team->flag }}</span>
                    <div>
                        <p data-testid="team-name" class="font-bold uppercase tracking-tight">
                            {{ $team->name }}
                        </p>
                        <p data-testid="team-code" class="text-xs font-mono text-stone-500">
                            {{ $team->code }}
                        </p>
                    </div>
                </div>
            @endforeach
        </div>
    </section>
@endsection
