<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogSiteResource extends JsonResource
{
    public function toArray($request)
    {
        $media = $this->getMedia('upload_blog')->first();

        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'description' => $this->description,
            'tags' => $this->tags ?? [],
            'read_time' => $this->read_time,
            'image' => $media ? (new MediaResource($media))->toArray($request)['path'] : null,
            'created_at_parsed' => Carbon::parse($this->created_at)->format('M d, Y, g:i A'),
        ];
    }
}
