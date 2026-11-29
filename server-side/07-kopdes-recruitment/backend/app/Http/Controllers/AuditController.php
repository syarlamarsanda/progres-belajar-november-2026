<?php

namespace App\Http\Controllers;

use App\Models\IntegrityReport;
use App\Models\KopdesAudit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AuditController extends Controller
{
    public function index()
    {
        $audits = KopdesAudit::with('vacancy')->orderBy('id')->get();

        return response()->json([
            'status' => 'success',
            'message' => 'Audit records retrieved successfully',
            'data' => [
                'national_target' => 19000000,
                'total_jobs_created' => $audits->sum('real_employment_count'),
                'audits' => $audits->map(fn ($audit) => [
                    'kopdes_name' => $audit->vacancy->kopdes_name,
                    'legality_status' => $audit->legality_status,
                    'village_capital_realization' => $audit->village_capital_realization,
                    'real_employment_count' => $audit->real_employment_count,
                    'last_audited_at' => $audit->last_audited_at,
                ]),
            ],
        ]);
    }

    public function storeReport(Request $request)
    {
        $data = $request->validate([
            'vacancy_id' => 'required|exists:job_vacancies,id',
            'issue_type' => 'required|in:FICTIVE_COOPERATIVE,SUBSIDY_MISUSE,NEPOTISM_RECRUITMENT,FUND_TRANSPARENCY',
            'chronology' => 'required|string',
        ]);

        $report = DB::transaction(function () use ($data, $request) {
            $report = IntegrityReport::create([
                ...$data,
                'user_id' => $request->user()->id,
                'report_reference' => 'TMP-' . uniqid(),
                'status' => 'UNDER_INVESTIGATION',
            ]);

            $report->update([
                'report_reference' => 'RPT-' . now('Asia/Jakarta')->format('ymd') . '-' . str_pad($report->id, 4, '0', STR_PAD_LEFT),
            ]);

            return $report;
        });

        return response()->json([
            'status' => 'success',
            'message' => 'Integrity report submitted successfully',
            'data' => [
                'report' => [
                    'id' => $report->id,
                    'report_reference' => $report->report_reference,
                    'issue_type' => $report->issue_type,
                    'status' => $report->status,
                    'created_at' => $report->created_at,
                ],
            ],
        ], 201);
    }
}