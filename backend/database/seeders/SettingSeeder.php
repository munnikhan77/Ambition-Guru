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
            'sort_order' => 1,
        ]);

        $social = Setting::create([
            'parent_id' => null,
            'group_name' => 'social',
            'key' => 'social_link',
            'label' => 'Social Links',
            'type' => 'category',
            'sort_order' => 2,
        ]);

        $popup = Setting::create([
            'parent_id' => null,
            'group_name' => 'popup',
            'key' => 'popup_category',
            'label' => 'Popup Settings',
            'type' => 'category',
            'sort_order' => 3,
        ]);

        // 2. Create Child Settings for General Category

        Setting::create([
            'parent_id' => $popup->id,
            'group_name' => 'popup',
            'key' => 'popup_image',
            'label' => 'Popup Image',
            'type' => 'image',
            'sort_order' => 1,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'sitename',
            'label' => 'Site Name',
            'type' => 'text',
            'sort_order' => 2,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'sitelogo',
            'label' => 'Site Logo',
            'type' => 'image',
            'sort_order' => 3,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'favicon',
            'label' => 'Favicon',
            'type' => 'image',
            'sort_order' => 4,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'footer_logo',
            'label' => 'Footer Logo',
            'type' => 'image',
            'sort_order' => 5,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'footer_description',
            'label' => 'Footer Description',
            'type' => 'textarea',
            'sort_order' => 6,
        ]);

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'contact_us',
            'label' => 'Contact Us',
            'type' => 'textarea',
            'value' => "Putalisadak, Kathmandu\ninfo@ambitiongurucollege.edu.np\n01-5970287",
            'sort_order' => 7,
        ]);

        // 3. Create Child Settings for Social Category
        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'social_links',
            'label' => 'Social Links',
            'type' => 'social_links', // Custom type
            'extra' => [],
            'sort_order' => 1,
        ]);
    }
}
