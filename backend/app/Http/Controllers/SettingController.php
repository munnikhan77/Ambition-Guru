<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Setting;
use App\Http\Resources\SettingListResource;
use App\Http\Resources\SettingDetailResource;
use App\Http\Requests\SettingCreateRequest;
use App\Http\Requests\SettingUpdateRequest;

class SettingController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Setting::class,
            SettingDetailResource::class,
            SettingListResource::class,
            SettingCreateRequest::class,
            SettingUpdateRequest::class
        );
    }
}
