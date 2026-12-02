<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\StudentSpeak;
use Carbon\Carbon;
use Plank\Mediable\Exceptions\MediaUrlException;
use YajTech\Crud\Helper\ResourceHelper;

class StudentSpeakListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new StudentSpeak();

        return [
            ...ResourceHelper::makeResource($model, $this),
            'video_url' => $this->resolveVideoUrl(),
            'created_at' => $this->created_at,
        ];
    }

    private function resolveVideoUrl(): ?string
    {
        $media = $this->getMedia('upload_studentspeak')->first();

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
