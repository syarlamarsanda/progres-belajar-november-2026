<?php

namespace App\Http\Resources;

use App\Models\Vaccination;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VaccinationResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
       $queue = Vaccination::where('spot_id', $this->spot_id)
        ->where('date', $this->date)
        ->where('id', '<=', $this->id)
        ->count();

        return  [
            'queue'=>$queue,
            'dose'=>$this->dose,
            'vaccination_date'=>$this->date,
            'spot'=>[
                'id'=>$this->spot->id,
                'name'=>$this->spot->name,
                'address'=>$this->spot->address,
                'serve'=>$this->spot->serve,
                'capacity'=>$this->spot->capacity,
                'regional'=>[
                    'id'=> $this->spot->regional->id,
                    'province'=>$this->spot->regional->province,
                    'district'=>$this->spot->regional->district,
                ],
            ],
            'status'=> $this->vaccine_id ? 'done':'registered',
            'vaccine'=>$this->vaccine ? [
                'id'=>$this->vaccine->id,
                'name'=>$this->vaccine->name,
            ] : null,
            'vaccinator' => $this->doctor ? [
                'id'=>$this->doctor->id,
                'role'=>$this->doctor->role,
                'name'=>$this->doctor->name,
            ]: null,
        ];
    }
}
