<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;

class Fixture extends Model
{
    protected $guarded = ['id'];
    public $timestamps = false;

    public function homeTeam()
    {
        return $this->belongsTo(Team::class, 'home_team_id');
    }

    public function awayTeam()
    {
        return $this->belongsTo(Team::class, 'away_team_id');
    }

    public function stadium()
    {
        return $this->belongsTo(Stadium::class, 'stadium_id');
    }
    public function fixtureTickets()
    {
        return $this->hasMany(FixtureTicket::class, 'fixture_id')->orderBy('id');
    }

    public function getStatusAttribute()
    {
        $start = Carbon::parse($this->match_datetime);
        $end = $start->copy()->addHours(2);

        if (now()->lt($start)) {
            return 'Upcoming';
        }
        if (now()->lt($end)) {
            return 'Ongoing';
        }
        return 'Finished';
    }
}
