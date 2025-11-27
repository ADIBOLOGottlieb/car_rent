<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PaymentController extends Controller
{
    /**
     * Process payment for a reservation.
     *
     * POST /api/payments/process
     */
    public function process(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'reservation_id' => 'required|exists:reservations,id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|string|in:stripe', // Assuming Stripe for now
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $reservation = Reservation::find($request->reservation_id);

        // Ensure the reservation belongs to the authenticated user
        if ($reservation->user_id !== auth()->id()) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // Check if reservation status is pending
        if ($reservation->status !== 'pending') {
            return response()->json(['error' => 'Reservation is not in pending status'], 400);
        }

        // Check if payment already exists
        if ($reservation->payment) {
            return response()->json(['error' => 'Payment already processed'], 400);
        }

        // Here you would integrate with Stripe or other payment gateway
        // For now, simulate success

        $payment = Payment::create([
            'reservation_id' => $reservation->id,
            'amount' => $request->amount,
            'payment_method' => $request->payment_method,
            'transaction_id' => 'simulated_' . time(), // Simulated
            'status' => 'completed',
        ]);

        // Update reservation status
        $reservation->update(['status' => 'confirmed']);

        // Update car availability status
        $reservation->car->update(['availability_status' => 'rented']);

        return response()->json([
            'message' => 'Payment processed successfully',
            'payment' => $payment,
        ]);
    }
}
