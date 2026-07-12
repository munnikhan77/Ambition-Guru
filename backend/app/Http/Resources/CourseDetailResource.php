<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;
use App\Http\Resources\MediaResource;

class CourseDetailResource extends JsonResource
{
    public function toArray($request)
    {
        $structurePdf = $this->getMedia('course_structure_pdf')->first();

        return [
            ...parent::toArray($request),
            'category_id'   => $this->category_id,
            'category_name' => $this->category?->name,
            'contents'      => $this->resolveContents(),
            'course_structure_pdf' => $structurePdf ? new MediaResource($structurePdf) : null,
            'edit_button'   => true,
            'delete_button' => true,
            'created_at'    => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at'    => Carbon::parse($this->updated_at)->toFormattedDayDateString(),

        ];
    }

    private function resolveContents(): array
    {
        return collect($this->contents ?? [])->map(function ($block) {
            $media = isset($block['media_tag']) ? $this->getMedia($block['media_tag'])->first() : null;

            return [
                'id' => $block['id'] ?? null,
                'title' => $block['title'] ?? null,
                'description' => $block['description'] ?? null,
                'media' => $media ? new MediaResource($media) : null,
            ];
        })->values()->all();
    }
}
