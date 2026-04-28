<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::updateOrCreate(['email' => 'admin@ansiwave.com'], [
            'name' => 'Sikina (Admin)',
            'password' => bcrypt('password'), // You can change this later
        ]);

        $settings = [
            ['key' => 'cv_file', 'value' => null, 'type' => 'file'],
            ['key' => 'phone', 'value' => '+261 34 00 000 00', 'type' => 'text'],
            ['key' => 'email', 'value' => 'contact@ansiwave.com', 'type' => 'text'],
            ['key' => 'address', 'value' => 'Antananarivo, Madagascar', 'type' => 'text'],
        ];

        foreach ($settings as $setting) {
            \App\Models\Setting::updateOrCreate(['key' => $setting['key']], $setting);
        }
    }
}
