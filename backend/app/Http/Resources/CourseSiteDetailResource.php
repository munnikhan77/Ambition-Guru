<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CourseSiteDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'contents' => $this->resolveContents($request),
        ];
    }

    private function resolveContents($request): array
    {
        return collect($this->contents ?? [])->map(function ($block) use ($request) {
            $media = isset($block['media_tag']) ? $this->getMedia($block['media_tag'])->first() : null;

            return [
                'id' => $block['id'] ?? null,
                'title' => $block['title'] ?? null,
                'description' => $block['description'] ?? null,
                'media' => $media ? ['path' => (new MediaResource($media))->toArray($request)['path']] : null,
            ];
        })->values()->all();
    }
}
