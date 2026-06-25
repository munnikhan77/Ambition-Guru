<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use YajTech\Crud\Helper\RequestValidationHelper;
use App\Models\Course;

class CourseCreateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'               => 'required|string|max:255',
            'abbreviation'        => 'required|string|max:255',
            'university'          => 'required|string|max:255',
            'field'               => 'required|string|max:255',
            // optional fields
            'degree_level'        => 'nullable|string|max:50',
            'duration_year'       => 'nullable|integer',
            'semesters_count'     => 'nullable|integer',
            'skills_gained'       => 'nullable|array',
            'career_opportunities'=> 'nullable|array',
            'learning_approach'   => 'nullable|array',
            'industry_demand'     => 'nullable|array',
            'contents'            => 'nullable|array',
            'status'              => 'nullable|boolean',
        ];
    }
}
