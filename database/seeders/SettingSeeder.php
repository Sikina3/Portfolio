<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Setting;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'hero_name'           => 'ANDRIAMASINORO Iato Sikina Muella Anais',
            'hero_job_title'      => 'Développeuse Web & Mobile – Fullstack',
            'hero_job_title_en'   => 'Web & Mobile Fullstack Developer',
            'hero_description'    => "Développeuse web et mobile fullstack, motivée et organisée, avec une expérience en projets concrets, à l'aise sur le backend comme le frontend, et une forte envie d'apprendre et de progresser.",
            'hero_description_en' => 'Fullstack web and mobile developer, motivated and organized, with hands-on project experience, comfortable on both backend and frontend, eager to learn and grow.',
            'about_text'          => "Développeuse web et mobile fullstack, motivée et organisée, avec une expérience en projets concrets, à l'aise sur le backend comme le frontend, et une forte envie d'apprendre et de progresser.",
            'about_text_en'       => 'Fullstack web and mobile developer, motivated and organized, with hands-on project experience, comfortable on both backend and frontend, eager to learn and grow.',
            'phone'               => '+261 34 29 438 02',
            'email'               => 'anaissikina48@gmail.com',
            'address'             => 'Tanamakoa 12/11 Toamasina, Madagascar',
            'site_title'          => 'Sikina Anais | Portfolio',
            'site_description'    => 'Développeuse Web & Mobile Fullstack – Madagascar',
            'logo_text'           => 'Sikina',
            'github_url'          => 'https://github.com',
            'linkedin_url'        => 'https://linkedin.com',
            'youtube_url'         => '',
            'cv_file'             => null,
        ];

        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
