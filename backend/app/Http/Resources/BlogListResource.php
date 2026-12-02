<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class BlogListResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'short_description' => $this->short_description,
            'read_time' => $this->read_time,
            'status' => $this->status,
            'image' => $this->getMedia('upload_blog')->first()?->getUrl() ?? null,
        ];
    }
}
