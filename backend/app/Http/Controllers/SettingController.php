<?php

namespace App\Http\Controllers;

use App\Models\Setting;


class SettingController extends Controller
{

    //Getting all categories (parent only) 
    public function index()
    {
        $categories = Setting::whereNull('parent_id')->where('type', 'category')->orderBy('sort_order')->get();
        return response()->json($categories);
    }

    //getting children of a specific category
    public function show(Setting $setting)
    {
        $children = $setting->children()->where('type', '!=', 'category')->get();
        return response()->json($children);
    }

    //Get everything grouped (categories and their children)

    public function all()
    { {
            $settings = Setting::whereNull('parent_id')->where('type', 'category')->with('childrenRecursive')->orderBy('sort_order')->get();
            return response()->json($settings);
        }
    }
}
