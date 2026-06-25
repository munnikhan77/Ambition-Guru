<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\ApplicationForm;
use App\Http\Resources\ApplicationFormListResource;
use App\Http\Resources\ApplicationFormDetailResource;
use App\Http\Requests\ApplicationFormCreateRequest;
use App\Http\Requests\ApplicationFormUpdateRequest;

class ApplicationFormController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            ApplicationForm::class,
            ApplicationFormDetailResource::class,
            ApplicationFormListResource::class,
            ApplicationFormCreateRequest::class,
            ApplicationFormUpdateRequest::class
        );
    }
}
