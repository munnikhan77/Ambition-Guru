<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;

class TestimonialDetailResource extends JsonResource
{
    public function toArray($request)
    {
        $media = $this->getMedia('upload_testimonial')->first();

        return [
            ...parent::toArray($request),
            'edit_button' => true,
            'delete_button' => true,
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
            'upload' => $media ? new MediaResource($media) : null,
        ];
    }
}
