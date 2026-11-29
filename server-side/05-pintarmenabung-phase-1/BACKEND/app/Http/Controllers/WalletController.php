<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use App\Models\Wallet;
use Illuminate\Http\Request;

class WalletController extends Controller
{
    private function notFound()
    {
        return response()->json([
            'status'=>'error',
            'message'=>'Not found',
        ], 404);
    }
    private function forbidden()
    {
        return response()->json([
            'status'=>'error',
            'message'=>'Forbidden access',
        ], 403);
    }
    public function index(Request $request)
    {
        $wallets = $request->user()->wallets()->with('currency')->get();

        foreach($wallets as $wallet){
            $wallet->append('balance');
        }
        return response()->json([
            'status'=>'success',
            'message'=>'Get all wallets successful',
            'data'=>[
                'wallets'=>$wallets
            ],
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'=>'required',
            'currency_code'=>'required|exists:currencies,code',
        ]);
        $currency = Currency::where('code', $request->currency_code)->first();

        $wallet = $request->user()->wallets()->create([
            'name'=>$request->name,
            'currency_id'=>$currency->id
        ]);
        return response()->json([
            'status'=>'success',
            'message'=>'Wallet added successful',
            'data'=>$wallet,
        ], 201);
    }
    public function  show(Request $request, $walletId)
    {
        $wallet =  Wallet::find($walletId);

        if(!$wallet){
            return $this->notFound();
        }
        if($request->user()->cannot('own', $wallet)){
            return $this->forbidden();
        }
        $wallet->append('balance');

        return response()->json([
            'status'=>'success',
            'message'=>'Get detail wallet successful',
            'data'=>$wallet,
        ]);

    }
    public function update(Request $request, $walletId)
    {
        $wallet = Wallet::find($walletId);

        if(!$wallet){
            return $this->notFound();
        }
        if($request->user()->cannot('own', $wallet)){
            return $this->forbidden();
        }
        $request->validate([
            'name'=>'required',
        ]);
        $wallet->update([
            'name'=>$request->name,
        ]);
        return response()->json([
            'status'=>'success',
            'message'=>'Wallet updated successful',
            'data'=>$wallet,
        ]);
    }
    public function destroy(Request $request, $walletId)
    {
        $wallet = Wallet::find($walletId);

        if(!$wallet){
            return $this->notFound();
        }
        if ($request->user()->cannot('own', $wallet)){
            return $this->forbidden();
        }
        $wallet->delete();

        return response()->json([
            'status'=>'success',
            'message'=>'Wallet deleted successful',
        ]);
    }

}
