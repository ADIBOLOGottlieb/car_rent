<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AdminController extends Controller
{
    /**
     * Get admin dashboard statistics.
     *
     * GET /api/admin/statistics
     */
    public function statistics()
    {
        $totalCars = Car::count();
        $availableCars = Car::where('availability_status', 'available')->count();
        $totalReservations = Reservation::count();
        $pendingReservations = Reservation::where('status', 'pending')->count();
        $confirmedReservations = Reservation::where('status', 'confirmed')->count();
        $cancelledReservations = Reservation::where('status', 'cancelled')->count();
        $totalUsers = User::count();
        $adminUsers = User::where('role', 'admin')->count();

        return response()->json([
            'total_cars' => $totalCars,
            'available_cars' => $availableCars,
            'total_reservations' => $totalReservations,
            'pending_reservations' => $pendingReservations,
            'confirmed_reservations' => $confirmedReservations,
            'cancelled_reservations' => $cancelledReservations,
            'total_users' => $totalUsers,
            'admin_users' => $adminUsers,
        ]);
    }

    /**
     * Display a listing of all users (Admin only).
     *
     * GET /api/admin/users
     */
    public function indexUsers()
    {
        $users = User::all();

        return response()->json($users);
    }

    /**
     * Display a listing of all reservations (Admin only).
     *
     * GET /api/admin/reservations
     */
    public function indexReservations()
    {
        $reservations = Reservation::with('user', 'car')->get();

        return response()->json($reservations);
    }

    /**
     * Update reservation status (Admin only).
     *
     * PUT /api/admin/reservations/{id}
     */
    public function updateReservation(Request $request, $id)
    {
        $reservation = Reservation::find($id);

        if (!$reservation) {
            return response()->json(['error' => 'Reservation not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'required|string|in:pending,confirmed,cancelled',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $reservation->update(['status' => $request->status]);

        return response()->json($reservation->load('user', 'car'));
    }
}
