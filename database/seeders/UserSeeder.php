<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@godev.co'],
            [
                'name' => 'Admin',
                'password' => Hash::make('admin1234'),
            ]
        );
    }
}
