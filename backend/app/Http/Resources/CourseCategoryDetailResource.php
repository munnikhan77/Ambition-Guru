<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class CourseCategoryDetailResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            ...parent::toArray($request),
            'edit_button'   => true,
            'delete_button' => true,
            'created_at'    => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at'    => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
        ];
    }
}
