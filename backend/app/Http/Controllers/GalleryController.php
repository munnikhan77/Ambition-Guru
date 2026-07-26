<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Gallery;
use App\Http\Resources\GalleryListResource;
use App\Http\Resources\GalleryDetailResource;
use App\Http\Resources\GalleryListSiteResource;
use App\Http\Resources\GalleryDetailSiteResource;
use App\Http\Requests\GalleryCreateRequest;
use App\Http\Requests\GalleryUpdateRequest;
use Illuminate\Http\Request;

class GalleryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Gallery::class,
            GalleryDetailResource::class,
            GalleryListResource::class,
            GalleryCreateRequest::class,
            GalleryUpdateRequest::class
        );
    }

    public function siteIndex(Request $request)
    {
        $galleries = Gallery::query()
            ->activeGalleries()
            ->latest()
            ->paginate($request->get('rowsPerPage', 9));

        return GalleryListSiteResource::collection($galleries);
    }

    public function getDetails($slug)
    {
        $gallery = Gallery::query()->where('slug', $slug)->activeGalleries()->firstOrFail();

        return response()->json([
            'data' => new GalleryDetailSiteResource($gallery),
        ]);
    }
}
