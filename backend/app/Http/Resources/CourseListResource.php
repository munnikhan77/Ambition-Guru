<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Course;
use YajTech\Crud\Helper\ResourceHelper;

class CourseListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Course();

        return array_merge(
            ['id' => $this->id, 'slug' => $this->slug],
            ResourceHelper::makeResource($model, $this)
        );
    }
}
