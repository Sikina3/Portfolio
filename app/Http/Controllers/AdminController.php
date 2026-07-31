<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Project;
use App\Models\Setting;
use App\Models\SiteVisit;
use App\Models\Skill;
use App\Models\Message;
use App\Models\Testimonial;
use App\Models\Client;

class AdminController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        if (Auth::attempt($credentials)) {
            $request->session()->regenerate();
            return redirect()->intended('panel');
        }

        return back()->withErrors([
            'email' => 'The provided credentials do not match our records.',
        ]);
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }

    public function dashboard()
    {
        $totalVisits = SiteVisit::sum('hits');
        $uniqueVisitors = SiteVisit::count();
        $totalProjects = Project::count();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'totalVisits' => $totalVisits,
                'uniqueVisitors' => $uniqueVisitors,
                'totalProjects' => $totalProjects
            ]
        ]);
    }

    public function projects()
    {
        return Inertia::render('Admin/Projects', [
            'projects' => Project::latest()->get()
        ]);
    }

    public function settings()
    {
        return Inertia::render('Admin/Settings', [
            'settings' => Setting::all()->pluck('value', 'key')
        ]);
    }

    public function skills()
    {
        return Inertia::render('Admin/Skills', [
            'skills' => Skill::latest()->get()
        ]);
    }

    public function storeSkill(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'icon' => 'nullable|string'
        ]);

        Skill::create($request->only('name', 'icon'));
        return back()->with('success', 'Skill added');
    }

    public function deleteSkill(Skill $skill)
    {
        $skill->delete();
        return back()->with('success', 'Skill deleted');
    }

    public function storeProject(Request $request)
    {
        $request->validate([
            'title'       => 'required|string',
            'type'        => 'required|string',
            'description' => 'required|string',
            'cover_photo' => 'nullable|image',
        ]);

        $path    = $request->hasFile('cover_photo')
            ? $request->file('cover_photo')->store('projects', 'public')
            : null;
        $apjPath = $request->hasFile('apj_file')
            ? $request->file('apj_file')->store('projects/files', 'public')
            : null;

        // presentation_photos : tableau de fichiers
        $photos = [];
        if ($request->hasFile('presentation_photos')) {
            foreach ($request->file('presentation_photos') as $photo) {
                $photos[] = $photo->store('projects/screenshots', 'public');
            }
        }

        $techStack = $request->tech_stack;
        if (is_string($techStack)) {
            $techStack = json_decode($techStack, true) ?? [];
        }

        Project::create([
            'title'               => $request->title,
            'type'                => $request->type,
            'client_name'         => $request->client_name,
            'description'         => $request->description,
            'url'                 => $request->url,
            'tech_stack'          => $techStack,
            'presentation_photos' => $photos,
            'cover_photo'         => $path,
            'apj_file'            => $apjPath,
        ]);

        return back()->with('success', 'Projet créé avec succès');
    }

    public function updateProject(Request $request, Project $project)
    {
        $data = $request->validate([
            'title'       => 'required|string',
            'type'        => 'required|string',
            'description' => 'required|string',
        ]);

        if ($request->hasFile('cover_photo')) {
            $data['cover_photo'] = $request->file('cover_photo')->store('projects', 'public');
        }
        if ($request->hasFile('apj_file')) {
            $data['apj_file'] = $request->file('apj_file')->store('projects/files', 'public');
        }

        // Déterminer les screenshots existants conservés
        $existingPhotos = [];
        if ($request->has('presentation_photos_retained')) {
            $retained = $request->presentation_photos_retained;
            if (is_string($retained)) {
                $retained = json_decode($retained, true) ?? [];
            }
            $existingPhotos = $retained;
        } else {
            $existingPhotos = $project->presentation_photos ?? [];
        }

        // Supprimer du disque les photos retirées
        $removedPhotos = array_diff($project->presentation_photos ?? [], $existingPhotos);
        foreach ($removedPhotos as $removed) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($removed);
        }

        // Nouvelles screenshots ajoutées
        if ($request->hasFile('presentation_photos')) {
            foreach ($request->file('presentation_photos') as $photo) {
                $existingPhotos[] = $photo->store('projects/screenshots', 'public');
            }
        }

        $techStack = $request->tech_stack;
        if (is_string($techStack)) {
            $techStack = json_decode($techStack, true) ?? [];
        }

        $data['client_name']         = $request->client_name;
        $data['url']                 = $request->url;
        $data['tech_stack']          = $techStack;
        $data['presentation_photos'] = $existingPhotos;

        $project->update($data);
        return back()->with('success', 'Projet mis à jour avec succès');
    }

    public function deleteProject(Project $project)
    {
        $project->delete();
        return back()->with('success', 'Project deleted successfully');
    }

    public function updateSettings(Request $request)
    {
        foreach ($request->all() as $key => $value) {
            if (in_array($key, ['cv_file', 'avatar', 'site_logo']) && $request->hasFile($key)) {
                $value = $request->file($key)->store('settings', 'public');
            }
            
            if (!in_array($key, ['_token'])) {
                Setting::updateOrCreate(['key' => $key], ['value' => $value]);
            }
        }
        return back()->with('success', 'Settings updated successfully');
    }

    // ─── Messages ─────────────────────────────────────────────────────────────
    public function messages()
    {
        return Inertia::render('Admin/Messages', [
            'messages' => Message::latest()->get()
        ]);
    }

    public function deleteMessage(Message $message)
    {
        $message->delete();
        return back()->with('success', 'Message supprimé');
    }

    public function markMessageRead(Message $message)
    {
        $message->update(['is_read' => true]);
        return back();
    }

    public function storeMessage(Request $request)
    {
        $data = $request->validate([
            'nom'     => 'required|string',
            'email'   => 'required|email',
            'sujet'   => 'required|string',
            'message' => 'required|string',
        ]);

        Message::create([
            'name'    => $data['nom'],
            'email'   => $data['email'],
            'subject' => $data['sujet'],
            'content' => $data['message'],
        ]);

        return back()->with('success', 'Message envoyé avec succès');
    }

    // ─── Testimonials ──────────────────────────────────────────────────────────
    public function testimonials()
    {
        return Inertia::render('Admin/Testimonials', [
            'testimonials' => Testimonial::latest()->get()
        ]);
    }

    public function storeTestimonial(Request $request)
    {
        $request->validate([
            'client_name' => 'required|string',
            'content'     => 'required|string',
        ]);

        $path = $request->hasFile('client_avatar') 
            ? $request->file('client_avatar')->store('testimonials', 'public') 
            : null;

        Testimonial::create([
            'client_name'   => $request->client_name,
            'client_role'   => $request->client_role,
            'content'       => $request->content,
            'client_avatar' => $path,
        ]);

        return back()->with('success', 'Témoignage ajouté');
    }

    public function deleteTestimonial(Testimonial $testimonial)
    {
        $testimonial->delete();
        return back()->with('success', 'Témoignage supprimé');
    }

    // ─── Clients ────────────────────────────────────────────────────────────────
    public function clients()
    {
        return Inertia::render('Admin/Clients', [
            'clients' => Client::latest()->get()
        ]);
    }

    public function storeClient(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'logo' => 'nullable|image',
        ]);

        $path = $request->hasFile('logo') 
            ? $request->file('logo')->store('clients', 'public')
            : null;

        Client::create([
            'name' => $request->name,
            'logo' => $path,
        ]);

        return back()->with('success', 'Client ajouté');
    }

    public function deleteClient(Client $client)
    {
        $client->delete();
        return back()->with('success', 'Client supprimé');
    }
}
