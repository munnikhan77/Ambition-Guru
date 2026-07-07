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
    {
        $settings = Setting::whereNull('parent_id')->where('type', 'category')->with('childrenRecursive')->orderBy('sort_order')->get();
        return response()->json($settings);
    }

    public function bulkUpdate(\Illuminate\Http\Request $request)
    {
        $settings = $request->input('settings', []);
        foreach ($settings as $settingData) {
            if (isset($settingData['key'])) {
                $setting = Setting::firstOrNew(['key' => $settingData['key']]);
                if (isset($settingData['value'])) {
                    $setting->value = $settingData['value'];
                }
                if (isset($settingData['extra'])) {
                    $setting->extra = $settingData['extra'];
                }
                if (isset($settingData['type'])) {
                    $setting->type = $settingData['type'];
                }
                if (isset($settingData['group_name'])) {
                    $setting->group_name = $settingData['group_name'];
                }
                $setting->save();

                if ($setting->type === 'image' && !empty($setting->value)) {
                    $setting->syncMedia($setting->value, 'image');
                }
            }
        }
        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
