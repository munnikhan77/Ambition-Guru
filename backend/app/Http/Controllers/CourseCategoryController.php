<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\CourseCategory;
use App\Http\Resources\CourseCategoryListResource;
use App\Http\Resources\CourseCategoryDetailResource;
use App\Http\Requests\CourseCategoryCreateRequest;
use App\Http\Requests\CourseCategoryUpdateRequest;

class CourseCategoryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            CourseCategory::class,
            CourseCategoryDetailResource::class,
            CourseCategoryListResource::class,
            CourseCategoryCreateRequest::class,
            CourseCategoryUpdateRequest::class
        );
    }

    /** Public endpoint — returns active categories with their active courses. */
    public function siteIndex()
    {
        $categories = CourseCategory::query()
            ->active()
            ->whereHas('courses', fn ($q) => $q->activeCourses())
            ->with(['courses' => fn ($q) => $q->activeCourses()->orderBy('id')])
            ->orderBy('sort_order')
            ->get();

        return response()->json([
            'data' => $categories->map(fn ($cat) => [
                'id'      => $cat->id,
                'name'    => $cat->name,
                'courses' => $cat->courses->map(fn ($c) => [
                    'id'           => $c->id,
                    'abbreviation' => $c->abbreviation,
                    'slug'         => $c->slug,
                ]),
            ]),
        ]);
    }
}
