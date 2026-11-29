<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'page'=>'nullable|integer|min:1',
            'per_page'=>'nullable|integer|min:1',
            'month'=>'nullable|integer|between:1,12',
            'year'=>'nullable|integer',
        ]);
        $transaction = Transaction::with(['wallet.currency', 'category'])
            ->whereHas('wallet', fn($q) => $q->where('user_id', $request->user()->id))
            ->when($request->wallet_id, fn($q) => $q->where('wallet_id', $request->wallet_id))
            ->when($request->month, fn($q) => $q->whereMonth('date', $request->month))
            ->when($request->year, fn($q) => $q->whereYear('date', $request->year))
            ->orderBy('date','desc')
            ->orderBy('id', 'desc')
            ->paginate($request->input('per_page', 25));
        return response()->json($transaction);
    }
    public function store(Request $request)
    {
        $data = $request->validate([
            'wallet_id'=>[
                'required',
                Rule::exists('wallets','id')
                    ->where('user_id', $request->user()->id)
                    ->whereNull('deleted_at'),
            ],
            'category_id'=>'required|exists:categories,id',
            'amount'=>'required|integer|min:1',
            'date'=>'required|date_format:Y-m-d',
            'note'=>'nullable',
        ]);
        $transaction = Transaction::create($data);
        return response()->json([
            'status'=>'success',
            'message'=>'Transaction added successful',
            'data'=>$transaction,
        ], 201);
    }

    public function destroy(Request $request, $transactionId)
    {
        $transaction = Transaction::whereHas('wallet')->find($transactionId);

        if(!$transaction){
            return response()->json([
                'status'=>'error',
                'message'=>'Not found',
            ],404);
        }

        if($request->user()->cannot('own', $transaction)){
            return response()->json([
                'status'=>'error',
                'message'=>'Forbidden access',
            ],403);
        }

        $transaction->delete();

        return response()->json([
            'status'=>'success',
            'message'=>'Transaction deleted successful',
        ]);
    }
}
