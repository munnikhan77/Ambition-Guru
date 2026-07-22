<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Testimonial;
use Carbon\Carbon;
use Plank\Mediable\Exceptions\MediaUrlException;
use YajTech\Crud\Helper\ResourceHelper;

class TestimonialListResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'student_name' => $this->student_name,
            'student_designation' => $this->student_designation,
            'testimonial'=> $this->testimonial,
            'image' => $this->resolveImageUrl(),
            'status' => $this->status,
        ];
    }

    private function resolveImageUrl(): ?string
    {
        $media = $this->getMedia('upload_testimonial')->first();

        if (!$media) {
            return null;
        }

        try {
            return $media->getTemporaryUrl(Carbon::now()->addDays(7));
        } catch (MediaUrlException) {
            return $media->getUrl();
        }
    }
}
