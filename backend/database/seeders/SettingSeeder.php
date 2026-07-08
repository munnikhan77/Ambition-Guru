<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create Main Categories (parent_id = null)
        $general = Setting::create([
            'parent_id' => null,
            'group_name' => 'general',
            'key' => 'general_category',
            'label' => 'General Settings',
            'type' => 'category',
        ]);

        $social = Setting::create([
            'parent_id' => null,
            'group_name' => 'social',
            'key' => 'social_link',
            'label' => 'Social Links',
            'type' => 'category',
         
        ]);

        $popup = Setting::create([
            'parent_id' => null,
            'group_name' => 'popup',
            'key' => 'popup_category',
            'label' => 'Popup Settings',
            'type' => 'category',
      
        ]);

        // 2. Create Child Settings for General Category

        Setting::create([
            'parent_id' => $popup->id,
            'group_name' => 'popup',
            'key' => 'popup_image',
            'label' => 'Popup Image',
            'type' => 'image',
         
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'sitename',
            'label' => 'Site Name',
            'type' => 'text',
            
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'sitelogo',
            'label' => 'Site Logo',
            'type' => 'image',
            
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'favicon',
            'label' => 'Favicon',
            'type' => 'image',
            
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'footer_description',
            'label' => 'Footer Description',
            'type' => 'textarea',
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'address',
            'label' => 'Address',
            'type' => 'text',
            'value' => 'Putalisadak, Kathmandu',
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'email',
            'label' => 'Email',
            'type' => 'text',
            'value' => 'info@ambitiongurucollege.edu.np',
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'phone',
            'label' => 'Phone',
            'type' => 'text',
            'value' => '01-5970287',
        ]);
        // 3. Create Child Settings for Social Category
        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'social_links',
            'label' => 'Social Links',
            'type' => 'social_links', // Custom type
            'extra' => [],
           
        ]);
    }
}
