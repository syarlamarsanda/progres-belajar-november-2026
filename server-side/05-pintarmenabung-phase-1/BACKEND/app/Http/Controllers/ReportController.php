<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function summary(Request $request, $type){
        $request->validate([
            'month'=>'nullable|integer|between:1,12',
            'year'=>'nullable|integer'
        ]);
        $categories = Category::where('type', strtoupper($type))->get();
        $summary = [];

        foreach($categories as $category){
            $amount = Transaction::where('category_id', $category->id)
                ->whereHas('wallet', fn ($q) => $q->where('user_id', $request->user()->id))
                ->when($request->wallet_id, fn ($q) => $q->where('wallet_id', $request->wallet_id))
                ->when($request->month, fn ($q) => $q->whereMonth('date', $request->month))
                ->when($request->year, fn($q) => $q->whereYear('date', $request->year))
                ->sum('amount');
            if($amount > 0){
                $summary[]=[
                    'category'=>$category,
                    'amount'=>(int)$amount,
                ];
            }
        }
        return response()->json([
            'status'=>'success',
            'message'=>'Get summary by ' . $type . ' category successful',
            'data'=>[
                'summary'=>$summary,
            ],
        ]);
    }
}
