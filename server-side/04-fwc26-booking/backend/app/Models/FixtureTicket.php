<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FixtureTicket extends Model
{
    protected $guarded = ['id'];
    public $timestamps = false;

    public function fixture()
    {
        return $this->belongsTo(Fixture::class, 'fixture_id');
    }
    public function stadiumSection()
    {
        return $this->belongsTo(StadiumSection::class, 'stadium_section_id');
    }
    public function bookings()
    {
        return $this->hasMany(Booking::class, 'fixture_ticket_id');
    }
}
