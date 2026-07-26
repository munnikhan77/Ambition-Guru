<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class GalleryDetailSiteResource extends JsonResource
{
    public function toArray($request)
    {
        $cover = $this->getMedia('upload_gallery')->first();

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'image' => $cover ? (new MediaResource($cover))->toArray($request)['path'] : null,
            'images' => MediaResource::collection($this->getMedia('upload_multiple_gallery')),
        ];
    }
}
