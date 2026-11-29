@extends('layouts.admin')

@section('title', 'Fixtures')

@section('content')
    <section id="fixtures" class="space-y-6 scroll-mt-10">
        <div class="border-b border-black pb-3 flex justify-between items-end">
            <h2 class="text-lg font-bold uppercase tracking-tight">
                Fixtures
            </h2>
        </div>

        <div class="overflow-x-auto border border-black">
            <table
                data-testid="fixture-table"
                class="w-full text-left border-collapse"
            >
                <thead>
                    <tr class="border-b border-black bg-stone-50 text-xs uppercase tracking-wider font-bold">
                        <th class="p-3 border-r border-black">Stage</th>
                        <th class="p-3 border-r border-black">Match</th>
                        <th class="p-3 border-r border-black">Stadium</th>
                        <th class="p-3 border-r border-black">Date & Time</th>
                        <th class="p-3 border-r border-black">Status</th>
                        <th class="p-3 text-center">Tickets</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-black">
                    @foreach ($fixtures as $fixture)
                        <tr class="hover:bg-black/5">
                            <td class="p-3 border-r border-black">
                                <span class="border border-black px-1.5 py-0.5 text-xs font-bold font-mono">{{ $fixture->stage }}</span>
                            </td>
                            <td class="p-3 border-r border-black font-bold">
                                {{ $fixture->homeTeam->flag }} {{ $fixture->homeTeam->code }} vs {{ $fixture->awayTeam->code }} {{ $fixture->awayTeam->flag }}
                            </td>
                            <td class="p-3 border-r border-black">
                                {{ $fixture->stadium->name }}
                            </td>
                            <td class="p-3 border-r border-black">
                                {{ $fixture->match_datetime }}
                            </td>
                            <td class="p-3 border-r border-black font-bold">
                                {{ $fixture->status }}
                            </td>
                            <td class="p-3 text-center font-mono">
                                <table class="w-full text-left border-collapse">
                                    <thead>
                                        <tr class="border border-black bg-stone-50 text-xs uppercase tracking-wider font-bold">
                                            <th class="px-1.5 py-1.5 border-r border-black">Section</th>
                                            <th class="px-1.5 py-1.5 border-r border-black">Remaining / Total</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-black">
                                        @foreach ($fixture->fixtureTickets as $ticket)
                                            <tr>
                                                <td class="border bg-white border-black px-1.5 py-0.5">
                                                    {{ $ticket->stadiumSection->name }}
                                                </td>
                                                <td class="border bg-white border-black px-1.5 py-0.5">
                                                    {{ number_format($ticket->remaining_quota) }} / {{ number_format($ticket->quota) }}
                                                </td>
                                            </tr>
                                        @endforeach
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </section>
@endsection
