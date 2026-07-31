<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminController;

Route::get('/', function () {
    // Increment site visit here simply
    $ip = request()->ip();
    $visit = \App\Models\SiteVisit::firstOrCreate(['ip_address' => $ip]);
    if (!$visit->wasRecentlyCreated && \Carbon\Carbon::parse($visit->updated_at)->diffInHours(now()) > 24) {
        $visit->increment('hits');
        $visit->touch();
    }
    
    $projects = \App\Models\Project::latest()->get();
    $skills = \App\Models\Skill::all();
    $settings = \App\Models\Setting::all()->pluck('value', 'key');
    $testimonials = \App\Models\Testimonial::latest()->get();
    $clients = \App\Models\Client::latest()->get();
    
    return Inertia::render('Home', [
        'projects' => $projects,
        'skills' => $skills,
        'settings' => $settings,
        'testimonials' => $testimonials,
        'clients' => $clients
    ]);
});

$loginPath = env('ADMIN_LOGIN_PATH', 'login');
Route::get('/' . $loginPath, [AdminController::class, 'showLogin'])->name('login');
Route::post('/' . $loginPath, [AdminController::class, 'login']);
Route::post('/logout', [AdminController::class, 'logout'])->name('logout');

// Contact public
Route::post('/contact', [AdminController::class, 'storeMessage'])->name('contact.store');

Route::middleware(['auth'])->prefix('panel')->group(function() {
    Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('/projects', [AdminController::class, 'projects'])->name('admin.projects');
    Route::get('/settings', [AdminController::class, 'settings'])->name('admin.settings');
    Route::get('/skills', [AdminController::class, 'skills'])->name('admin.skills');
    Route::get('/messages', [AdminController::class, 'messages'])->name('admin.messages');
    Route::get('/testimonials', [AdminController::class, 'testimonials'])->name('admin.testimonials');
    Route::get('/clients', [AdminController::class, 'clients'])->name('admin.clients');
    
    // Skill CRUD
    Route::post('/skills', [AdminController::class, 'storeSkill']);
    Route::delete('/skills/{skill}', [AdminController::class, 'deleteSkill']);
    
    // Project operations
    Route::post('/projects', [AdminController::class, 'storeProject']);
    Route::post('/projects/{project}', [AdminController::class, 'updateProject']);
    Route::delete('/projects/{project}', [AdminController::class, 'deleteProject']);
    
    // Setting operations
    Route::post('/settings', [AdminController::class, 'updateSettings']);

    // Message operations
    Route::post('/messages/{message}/read', [AdminController::class, 'markMessageRead']);
    Route::delete('/messages/{message}', [AdminController::class, 'deleteMessage']);

    // Testimonial CRUD
    Route::post('/testimonials', [AdminController::class, 'storeTestimonial']);
    Route::delete('/testimonials/{testimonial}', [AdminController::class, 'deleteTestimonial']);

    // Client CRUD
    Route::post('/clients', [AdminController::class, 'storeClient']);
    Route::delete('/clients/{client}', [AdminController::class, 'deleteClient']);
});
