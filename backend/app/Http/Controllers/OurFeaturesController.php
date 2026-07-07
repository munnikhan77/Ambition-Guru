<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\OurFeature;
use App\Http\Resources\OurFeaturesListResource;
use App\Http\Resources\OurFeaturesDetailResource;
use App\Http\Requests\OurFeaturesCreateRequest;
use App\Http\Requests\OurFeaturesUpdateRequest;

class OurFeaturesController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            OurFeature::class,
            OurFeaturesDetailResource::class,
            OurFeaturesListResource::class,
            OurFeaturesCreateRequest::class,
            OurFeaturesUpdateRequest::class
        );
    }

    public function siteIndex()
    {
        return OurFeaturesListResource::collection(
            OurFeature::query()->activeFeatures()->latest()->paginates()
        );
    }
}
