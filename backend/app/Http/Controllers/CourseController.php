<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Course;
use App\Http\Resources\CourseListResource;
use App\Http\Resources\CourseDetailResource;
use App\Http\Resources\CourseSiteDetailResource;
use App\Http\Requests\CourseCreateRequest;
use App\Http\Requests\CourseUpdateRequest;
use YajTech\Crud\Helper\ApiResponse;

class CourseController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Course::class,
            CourseDetailResource::class,
            CourseListResource::class,
            CourseCreateRequest::class,
            CourseUpdateRequest::class
        );
    }

    public function siteIndex()
    {
        return CourseListResource::collection(
            Course::query()->activeCourses()->latest()->paginates()
        );
    }

    public function getDetails($slug){

    $course = Course::query()->where('slug', $slug)->activeCourses()->firstOrFail();

    return response()->json([
        'data' => new CourseSiteDetailResource($course)
    ]);


    }
}
