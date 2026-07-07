<?php

use App\Http\Controllers\ApplicationFormController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\SettingController;
use App\Models\ApplicationForm;
use Illuminate\Support\Facades\Route;
use YajTech\Crud\Helper\CrudRoute;

Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
    Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('verify/forgot-password', [AuthController::class, 'verifyForgotPassword']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('profile', [AuthController::class, 'profile']);
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('update/profile', [AuthController::class, 'updateProfile']);
        Route::get('permissions', [AuthController::class, 'permissions']);
        Route::post('change-password', [AuthController::class, 'changePassword']);
    });
});

Route::prefix('admin')->middleware('auth:sanctum')->group(function () {
    CrudRoute::generateRoutes('inquiries', InquiryController::class);
    CrudRoute::generateRoutes('courses', CourseController::class);
    CrudRoute::generateRoutes('form', ApplicationFormController::class);
    Route::post('settings/bulk-update', [SettingController::class, 'bulkUpdate']);
    CrudRoute::generateRoutes('settings', SettingController::class);
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('medias', [MediaController::class, 'index']);
    Route::post('medias/upload', [MediaController::class, 'upload']);
    Route::post('medias/{media}', [MediaController::class, 'update']);
    Route::post('master/media/delete/{media}', [MediaController::class, 'destroy']);
});

Route::prefix('site')->group(function () {
    Route::post('inquiries', [InquiryController::class, 'store']);
    Route::get('courses', [CourseController::class, 'index']);
    Route::get('course/{slug}', [CourseController::class, 'getDetails']);
    Route::post('form', [ApplicationFormController::class, 'store']);

    Route::get('settings', [SettingController::class, 'index']);
    Route::get('settings/all', [SettingController::class, 'all']);
    Route::get('settings/{setting:key}', [SettingController::class, 'show']);
});
