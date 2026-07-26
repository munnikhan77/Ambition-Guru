<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class GalleryDetailResource extends JsonResource
{
    public function toArray($request)
    {
        $cover = $this->getMedia('upload_gallery')->first();

        return [
            ...parent::toArray($request),
            'upload' => $cover ? new MediaResource($cover) : null,
            'images' => MediaResource::collection($this->getMedia('upload_multiple_gallery')),
            'edit_button' => true,
            'delete_button' => true,
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
        ];
    }
}
