@extends('layouts.admin')

@section('title', 'Dashboard')

@section('content')
    <section id="homepage" class="space-y-6 scroll-mt-10">
        <div class="border-b border-black pb-3 flex justify-between items-end">
            <h1
                data-testid="homepage-title"
                class="text-xl font-bold uppercase tracking-tight"
            >
                Dashboard
            </h1>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="border border-black p-4">
                <p class="text-xs uppercase tracking-wider text-stone-500 font-bold mb-1">
                    Total Tiket Terjual
                </p>
                <p class="text-2xl font-bold" data-testid="total-tickets-sold">
                    {{ number_format($totalTicketsSold, 0, ',', '.') }}
                </p>
            </div>
            <div class="border border-black p-4">
                <p class="text-xs uppercase tracking-wider text-stone-500 font-bold mb-1">
                    Sisa Kuota Total
                </p>
                <p class="text-2xl font-bold" data-testid="total-remaining-quota">
                    {{ number_format($totalRemainingQuota, 0, ',', '.') }}
                </p>
            </div>
            <div class="border border-black p-4">
                <p class="text-xs uppercase tracking-wider text-stone-500 font-bold mb-1">
                    Total Pendapatan
                </p>
                <p class="text-2xl font-bold" data-testid="total-revenue">
                    $ {{ number_format($totalRevenue, 0, ',', '.') }}
                </p>
            </div>
        </div>
    </section>
@endsection
