<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CourseUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            // Cast string "true"/"false" from the frontend toggle to real booleans
            'status'          => filter_var($this->status, FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE),
            // Treat empty string as null for integer fields
            'duration_year'   => $this->duration_year   !== '' ? $this->duration_year   : null,
            'semesters_count' => $this->semesters_count !== '' ? $this->semesters_count : null,
        ]);
    }

    public function rules(): array
    {
        return [
            'category_id'         => 'nullable|integer|exists:course_categories,id',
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
            'course_structure_pdf'=> 'nullable',
            'status'              => 'nullable|boolean',
        ];
    }
}
