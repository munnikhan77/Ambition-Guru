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

        // 2. Create Child Settings for General Category

        Setting::create([
            'parent_id' => $general->id,
            'group_name' => 'general',
            'key' => 'popup_image',
            'label' => 'Popup Image',
            'type' => 'image',
            'sort_order' => 1,
        ]);
        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'facebook_link',
            'label' => 'Facebook Link',
            'type' => 'text',
            'sort_order' => 1,
        ]);

        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'instagram_link',
            'label' => 'Instagram Link',
            'type' => 'text',
            'sort_order' => 2,
        ]);

        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'youtube_link',
            'label' => 'YouTube Link',
            'type' => 'text',
            'sort_order' => 3,
        ]);

        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'linkedin_link',
            'label' => 'LinkedIn Link',
            'type' => 'text',
            'sort_order' => 4,
        ]);

        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'tiktok_link',
            'label' => 'TikTok Link',
            'type' => 'text',
            'sort_order' => 5,
        ]);

        Setting::create([
            'parent_id' => $social->id,
            'group_name' => 'social',
            'key' => 'whatsapp_number',
            'label' => 'WhatsApp Number',
            'type' => 'text',
            'sort_order' => 6,
        ]);
    }
}
