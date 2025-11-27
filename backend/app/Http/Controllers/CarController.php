<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CarController extends Controller
{
    /**
     * Display a listing of cars with optional filters.
     *
     * GET /api/cars?city=...&brand=...&price_min=...&price_max=...&available=true
     */
    public function index(Request $request)
    {
        $query = Car::query();

        // Filter by city
        if ($request->has('city') && $request->city) {
            $query->where('location_city', 'like', '%' . $request->city . '%');
        }

        // Filter by brand
        if ($request->has('brand') && $request->brand) {
            $query->where('brand', 'like', '%' . $request->brand . '%');
        }

        // Filter by price range
        if ($request->has('price_min') && is_numeric($request->price_min)) {
            $query->where('price_per_day', '>=', $request->price_min);
        }

        if ($request->has('price_max') && is_numeric($request->price_max)) {
            $query->where('price_per_day', '<=', $request->price_max);
        }

        // Filter by availability
        if ($request->has('available') && $request->available === 'true') {
            $query->where('availability_status', 'available');
        }

        $perPage = $request->get('per_page', 10);
        $cars = $query->paginate($perPage);

        return response()->json($cars);
    }

    /**
     * Display the specified car.
     *
     * GET /api/cars/{id}
     */
    public function show($id)
    {
        $car = Car::find($id);

        if (!$car) {
            return response()->json(['error' => 'Car not found'], 404);
        }

        return response()->json($car);
    }

    /**
     * Store a new car (Admin only).
     *
     * POST /api/admin/cars
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'brand' => 'required|string|max:255',
            'model' => 'required|string|max:255',
            'year' => 'required|integer|min:1900|max:' . (date('Y') + 1),
            'price_per_day' => 'required|numeric|min:0',
            'availability_status' => 'sometimes|string|in:available,rented,maintenance',
            'location_city' => 'required|string|max:255',
            'image_url' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $car = Car::create($request->all());

        return response()->json($car, 201);
    }

    /**
     * Update the specified car (Admin only).
     *
     * PUT /api/admin/cars/{id}
     */
    public function update(Request $request, $id)
    {
        $car = Car::find($id);

        if (!$car) {
            return response()->json(['error' => 'Car not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'brand' => 'sometimes|string|max:255',
            'model' => 'sometimes|string|max:255',
            'year' => 'sometimes|integer|min:1900|max:' . (date('Y') + 1),
            'price_per_day' => 'sometimes|numeric|min:0',
            'availability_status' => 'sometimes|string|in:available,rented,maintenance',
            'location_city' => 'sometimes|string|max:255',
            'image_url' => 'nullable|url',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $car->update($request->all());

        return response()->json($car);
    }

    /**
     * Remove the specified car (Admin only).
     *
     * DELETE /api/admin/cars/{id}
     */
    public function destroy($id)
    {
        $car = Car::find($id);

        if (!$car) {
            return response()->json(['error' => 'Car not found'], 404);
        }

        $car->delete();

        return response()->json(['message' => 'Car deleted successfully']);
    }
}
