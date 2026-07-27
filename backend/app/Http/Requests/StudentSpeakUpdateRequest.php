<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use YajTech\Crud\Helper\RequestValidationHelper;
use App\Models\StudentSpeak;

class StudentSpeakUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
         $model = new StudentSpeak();

         return RequestValidationHelper::makeRules($model, 'update');
    }
}
