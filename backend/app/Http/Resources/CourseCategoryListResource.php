<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\CourseCategory;
use YajTech\Crud\Helper\ResourceHelper;

class CourseCategoryListResource extends JsonResource
{
    public function toArray($request): array
    {
        $model = new CourseCategory();

        return array_merge(
            ['id' => $this->id],
            ResourceHelper::makeResource($model, $this)
        );
    }
}
