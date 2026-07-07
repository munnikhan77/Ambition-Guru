<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Blog;
use App\Http\Resources\BlogListResource;
use App\Http\Resources\BlogDetailResource;
use App\Http\Resources\BlogSiteResource;
use App\Http\Requests\BlogCreateRequest;
use App\Http\Requests\BlogUpdateRequest;
use Illuminate\Http\Request;

class BlogController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Blog::class,
            BlogDetailResource::class,
            BlogListResource::class,
            BlogCreateRequest::class,
            BlogUpdateRequest::class
        );
    }

    public function siteIndex(Request $request)
    {
        $blogs = Blog::query()
            ->activeBlogs()
            ->latest()
            ->paginate($request->get('rowsPerPage', 9));

        return BlogSiteResource::collection($blogs);
    }

    public function getDetails($slug)
    {
        $blog = Blog::query()->where('slug', $slug)->activeBlogs()->firstOrFail();

        return response()->json([
            'data' => new BlogSiteResource($blog),
        ]);
    }
}
