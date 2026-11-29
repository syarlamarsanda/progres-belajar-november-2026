<?php

namespace App\Http\Controllers;

use App\Models\IntegrityReport;
use App\Models\JobApplication;
use App\Models\JobVacancy;
use App\Models\KopdesAudit;
use App\Models\KopdesFeedback;
use App\Models\Regional;
use App\Models\Validation;
use App\Models\VacancyPosition;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function loginForm()
    {
        return view('admin.login');
    }

    public function login(Request $request)
    {
        $request->validate([
            'id_card_number' => 'required',
            'password' => 'required',
        ]);

        $credentials = [
            'id_card_number' => $request->id_card_number,
            'password' => $request->password,
            'is_admin' => 1,
        ];

        if (!Auth::attempt($credentials)) {
            return back()
                ->withErrors(['id_card_number' => 'ID card number or password incorrect'])
                ->onlyInput('id_card_number');
        }

        $request->session()->regenerate();

        return redirect('/dashboard');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }

    public function dashboard()
    {
        $acceptedApplications = JobApplication::where('application_status', 'ACCEPTED')->count();
        $remainingQuota = VacancyPosition::sum('remaining_quota');
        $awaitingPlacement = Validation::where('status', 'ACCEPTED')
            ->whereDoesntHave('user.application', fn ($q) => $q->where('application_status', 'ACCEPTED'))
            ->count();

        return view('admin.dashboard', compact('acceptedApplications', 'remainingQuota', 'awaitingPlacement'));
    }
    public function vacancies()
    {
        $vacancies = JobVacancy::with(['category', 'regional', 'positions'])
            ->orderBy('created_at')
            ->get();

        return view('admin.vacancies', compact('vacancies'));
    }

    public function regionals()
    {
        $regionals = Regional::with('vacancies.positions')
            ->orderBy('province')
            ->orderBy('district')
            ->orderBy('village')
            ->get();

        return view('admin.regionals', compact('regionals'));
    }
        public function validations()
    {
        $validations = Validation::with(['user', 'category', 'validator'])
            ->orderBy('id')
            ->get();

        return view('admin.validations', compact('validations'));
    }
    public function updateValidation(Request $request, $validationId)
    {
        $validation = Validation::findOrFail($validationId);

        $request->validate([
            'status' => 'required|in:ACCEPTED,DECLINED',
            'validator_notes' => 'nullable|string',
        ]);

        $validation->update([
            'status' => $request->status,
            'validator_notes' => $request->validator_notes,
            'validator_id' => $request->user()->id,
        ]);

        return redirect('/validations')->with('success', 'Validation updated successfully');
    }
        public function audits()
    {
        $audits = KopdesAudit::with('vacancy')->orderBy('id')->get();
        $feedbacks = KopdesFeedback::with(['user', 'vacancy'])->orderBy('id')->get();
        $reports = IntegrityReport::with(['user', 'vacancy'])->orderBy('id')->get();

        return view('admin.audits', compact('audits', 'feedbacks', 'reports'));
    }

    public function updateAudit(Request $request, $auditId)
    {
        $audit = KopdesAudit::findOrFail($auditId);

        $request->validate([
            'legality_status' => 'required|in:VERIFIED_ACTIVE,UNDER_INVESTIGATION,SUSPENDED_FICTIVE',
            'auditor_notes' => 'nullable|string',
        ]);

        $audit->update([
            'legality_status' => $request->legality_status,
            'auditor_notes' => $request->auditor_notes,
            'last_audited_at' => now('Asia/Jakarta')->format('Y-m-d H:i:s'),
        ]);

        return redirect('/audits')->with('success', 'Kopdes verification status updated successfully');
    }

    public function respondFeedback(Request $request, $feedbackId)
    {
        $feedback = KopdesFeedback::findOrFail($feedbackId);

        $request->validate([
            'admin_response' => 'required|string',
        ]);

        $feedback->update([
            'admin_response' => $request->admin_response,
        ]);

        return redirect('/audits')->with('success', 'Response posted successfully');
    }
}