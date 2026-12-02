<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\StudentSpeak;
use App\Http\Resources\StudentSpeakListResource;
use App\Http\Resources\StudentSpeakDetailResource;
use App\Http\Requests\StudentSpeakCreateRequest;
use App\Http\Requests\StudentSpeakUpdateRequest;

class StudentSpeakController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            StudentSpeak::class,
            StudentSpeakDetailResource::class,
            StudentSpeakListResource::class,
            StudentSpeakCreateRequest::class,
            StudentSpeakUpdateRequest::class
        );
    }

    public function siteIndex()
    {
        return StudentSpeakListResource::collection(
            StudentSpeak::query()->activeStudentSpeaks()->latest()->paginates()
        );
    }
}
