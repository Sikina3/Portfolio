<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $guarded = [];

    protected $casts = [
        'tech_stack'           => 'array',
        'presentation_photos'  => 'array',
    ];

    // Accessor : "screenshots" = alias de presentation_photos pour le frontend
    public function getScreenshotsAttribute(): array
    {
        return array_map(
            fn($p) => asset('storage/' . $p),
            $this->presentation_photos ?? []
        );
    }

    // Accessor : cover_photo avec URL complète
    public function getCoverPhotoUrlAttribute(): ?string
    {
        return $this->cover_photo ? asset('storage/' . $this->cover_photo) : null;
    }

    protected $appends = ['screenshots', 'cover_photo_url'];
}
