<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class JobVacancyResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'=>$this->id,
            'category'=>$this->jobCategory,
            'company'=>$this->company,
            'address'=>$this->address,
            'description'=>$this->description,
            'available_position'=>$this->availablePositions->map(function ($position){
                $data = [
                    'id'=>$position->id,
                    'position'=>$position->position,
                    'capacity'=>$position->capacity,
                    'apply_capacity'=>$position->apply_capacity,
                ];
                if(isset($position->job_apply_positions_count)){
                    $data['apply_count'] = $position->job_apply_positions_count;
                }
                return $data;
            }),
        ];
    }
}
