<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

// ✅ IMPORT BAKONG CLASSES
use Bakong\KHQR\BakongKHQR;
use Bakong\KHQR\Data\IndividualInfo;
use Bakong\KHQR\Data\KHQRData;

class PaymentController extends Controller
{
    /**
     * CREATE KHQR
     */
    public function createKhqr(Request $request)
    {
        $request->validate([
            'amount' => 'required|numeric|min:0.01',
        ]);

        // ✅ Merchant info
        $merchant = new IndividualInfo(
            bakongAccountID: 'kheng_phet@acledabank.com', 
            merchantName: '',
            merchantCity: 'Phnom Penh',
            currency: KHQRData::CURRENCY_USD,
            amount: $request->input('amount')
        );

        // ✅ Generate KHQR
        $qr = BakongKHQR::generateIndividual($merchant);

        return response()->json([
            'qr'  => $qr->data['qr'],
            'md5' => $qr->data['md5'],
        ]);
    }

    /**
     * VERIFY PAYMENT
     */
    public function verifyKhqr(Request $request)
    {
        $request->validate([
            'md5' => 'required|string',
        ]);

        $bakong = new BakongKHQR(env('BAKONG_TOKEN'));

        $result = $bakong->checkTransactionByMD5(
            $request->input('md5')
        );

        return response()->json($result);
    }
}
