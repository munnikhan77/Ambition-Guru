<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\ApplicationForm;
use YajTech\Crud\Helper\ResourceHelper;

class ApplicationFormListResource extends JsonResource
{
    public function toArray($request)
    {
        // $model = new ApplicationForm();

        // return ResourceHelper::makeResource($model, $this);

        return [
            'id' => $this->id,
            'full_name' =>$this->full_name,
            'email'=>$this->email,
            'phone_number'=>$this->phone_number,
            // 'course'=> $this->course,
            'course_title'=>$this->course?->abbreviation,
        ];
    }

    
}
