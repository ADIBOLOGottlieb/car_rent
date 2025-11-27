<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class ReservationController extends Controller
{
    /**
     * Display a listing of user's reservations.
     *
     * GET /api/reservations
     */
    public function index()
    {
        $reservations = auth()->user()->reservations()->with('car')->get();

        return response()->json($reservations);
    }

    /**
     * Store a new reservation.
     *
     * POST /api/reservations
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'car_id' => 'required|exists:cars,id',
            'start_date' => 'required|date|after:today',
            'end_date' => 'required|date|after:start_date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $car = Car::find($request->car_id);

        // Check if car is available
        if ($car->availability_status !== 'available') {
            return response()->json(['error' => 'Car is not available for reservation'], 400);
        }

        // Check for conflicting reservations
        $conflictingReservation = Reservation::where('car_id', $request->car_id)
            ->where('status', '!=', 'cancelled')
            ->where(function ($query) use ($request) {
                $query->whereBetween('start_date', [$request->start_date, $request->end_date])
                      ->orWhereBetween('end_date', [$request->start_date, $request->end_date])
                      ->orWhere(function ($q) use ($request) {
                          $q->where('start_date', '<=', $request->start_date)
                            ->where('end_date', '>=', $request->end_date);
                      });
            })
            ->exists();

        if ($conflictingReservation) {
            return response()->json(['error' => 'Car is already reserved for the selected dates'], 400);
        }

        // Calculate total price
        $startDate = Carbon::parse($request->start_date);
        $endDate = Carbon::parse($request->end_date);
        $days = $startDate->diffInDays($endDate);
        $totalPrice = $days * $car->price_per_day;

        $reservation = Reservation::create([
            'user_id' => auth()->id(),
            'car_id' => $request->car_id,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
            'total_price' => $totalPrice,
            'status' => 'pending',
        ]);

        return response()->json($reservation->load('car'), 201);
    }

    /**
     * Display the specified reservation.
     *
     * GET /api/reservations/{id}
     */
    public function show($id)
    {
        $reservation = auth()->user()->reservations()->with('car')->find($id);

        if (!$reservation) {
            return response()->json(['error' => 'Reservation not found'], 404);
        }

        return response()->json($reservation);
    }

    /**
     * Update the specified reservation (e.g., cancel).
     *
     * PUT /api/reservations/{id}
     */
    public function update(Request $request, $id)
    {
        $reservation = auth()->user()->reservations()->find($id);

        if (!$reservation) {
            return response()->json(['error' => 'Reservation not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'required|string|in:cancelled', // Only allow cancelling for now
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Only allow cancelling if not already confirmed or completed
        if (!in_array($reservation->status, ['pending', 'confirmed'])) {
            return response()->json(['error' => 'Cannot cancel this reservation'], 400);
        }

        $reservation->update(['status' => 'cancelled']);

        return response()->json($reservation->load('car'));
    }
}
