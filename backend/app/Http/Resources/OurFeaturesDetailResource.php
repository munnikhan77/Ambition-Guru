<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use Carbon\Carbon;

class OurFeaturesDetailResource extends JsonResource
{
    public function toArray($request)
    {
        $media = $this->getMedia('upload_ourfeature')->first();

        return [
            ...parent::toArray($request),
            'upload' => $media ? new MediaResource($media) : null,
            'edit_button' => true,
            'delete_button' => true,
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
        ];
    }
}
