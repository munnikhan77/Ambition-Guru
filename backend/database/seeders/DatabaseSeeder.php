<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $permissionNames = [
            'view-blogs', 'create-blogs', 'edit-blogs', 'delete-blogs',
            'view-clients', 'create-clients', 'edit-clients', 'delete-clients',
            'view-testimonials', 'create-testimonials', 'edit-testimonials', 'delete-testimonials',
            'view-stories', 'create-stories', 'edit-stories', 'delete-stories',
            'view-faqs', 'create-faqs', 'edit-faqs', 'delete-faqs',
            'view-donations', 'create-donations', 'edit-donations', 'delete-donations',
            'view-website', 'edit-website',
            'view-social-links', 'edit-social-links',
            'view-terms', 'edit-terms',
            'view-privacy', 'edit-privacy',
            'view-profile', 'edit-profile',
            'view-contact-forms',
            'view-contact-info',
        ];

        foreach ($permissionNames as $name) {
            Permission::firstOrCreate(['name' => $name, 'guard_name' => 'api']);
        }

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        $admin = User::updateOrCreate(
            ['email' => 'admin@ambitiongurucollege.edu.np'],
            [
                'name' => 'AG College Admin',
                'username' => 'admin',
                'email' => 'admin@ambitiongurucollege.edu.np',
                'password' => Hash::make('password'),
                'mobile_no' => '+977-9800000000',
                'is_owner' => true,
            ]
        );

        $admin->syncPermissions($permissionNames);
    }
}
