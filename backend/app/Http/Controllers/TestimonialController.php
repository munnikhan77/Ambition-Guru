<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Testimonial;
use App\Http\Resources\TestimonialListResource;
use App\Http\Resources\TestimonialDetailResource;
use App\Http\Requests\TestimonialCreateRequest;
use App\Http\Requests\TestimonialUpdateRequest;

class TestimonialController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Testimonial::class,
            TestimonialDetailResource::class,
            TestimonialListResource::class,
            TestimonialCreateRequest::class,
            TestimonialUpdateRequest::class
        );
    }

    public function siteIndex()
    {
        return TestimonialListResource::collection(
            Testimonial::query()->activeTestimonials()->latest()->paginates()
        );
    }
}
