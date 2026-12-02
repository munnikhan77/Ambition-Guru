<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class GalleryListResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'status' => $this->status,
            'image' => $this->getMedia('upload_gallery')->first()?->getUrl() ?? null,
            'images_count' => $this->getMedia('upload_multiple_gallery')->count(),
        ];
    }
}
