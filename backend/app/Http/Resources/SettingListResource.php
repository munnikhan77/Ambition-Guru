<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Setting;
use YajTech\Crud\Helper\ResourceHelper;

class SettingListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Setting();

        return ResourceHelper::makeResource($model, $this);
    }
}
