<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\OurFeature;
use YajTech\Crud\Helper\ResourceHelper;

class OurFeaturesListResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'image' => $this->getMedia('upload_ourfeature')->first()?->getUrl(),

        ];
    }
}
