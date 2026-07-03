<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Testimonial;
use YajTech\Crud\Helper\ResourceHelper;

class TestimonialListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Testimonial();

        return ResourceHelper::makeResource($model, $this);
    }
}
