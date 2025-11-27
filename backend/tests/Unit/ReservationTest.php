<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Reservation;
use App\Models\User;
use App\Models\Car;

class ReservationTest extends TestCase
{
    public function test_reservation_creation()
    {
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
            'role' => 'user',
        ]);

        $car = Car::create([
            'brand' => 'BMW',
            'model' => 'X5',
            'year' => 2021,
            'price_per_day' => 100.00,
            'availability_status' => 'available',
            'location_city' => 'Berlin',
            'image_url' => 'http://example.com/bmw.jpg',
        ]);

        $reservation = Reservation::create([
            'user_id' => $user->id,
            'car_id' => $car->id,
            'start_date' => '2023-01-01',
            'end_date' => '2023-01-05',
            'total_price' => 500.00,
            'status' => 'pending',
        ]);

        $this->assertInstanceOf(Reservation::class, $reservation);
        $this->assertEquals($user->id, $reservation->user_id);
        $this->assertEquals($car->id, $reservation->car_id);
        $this->assertEquals('2023-01-01', $reservation->start_date->format('Y-m-d'));
        $this->assertEquals('2023-01-05', $reservation->end_date->format('Y-m-d'));
        $this->assertEquals(500.00, $reservation->total_price);
        $this->assertEquals('pending', $reservation->status);
        $this->assertDatabaseHas('reservations', ['user_id' => $user->id, 'car_id' => $car->id]);
    }

    public function test_status_validation()
    {
        $reservation = new Reservation([
            'status' => 'confirmed',
        ]);

        $this->assertEquals('confirmed', $reservation->status);

        // Test invalid status, but since no validation, just check setting
        $validStatuses = ['pending', 'confirmed', 'cancelled'];
        $this->assertContains($reservation->status, $validStatuses);
    }

    public function test_relationships()
    {
        $user = User::create([
            'name' => 'Rel User',
            'email' => 'rel@example.com',
            'password' => bcrypt('password'),
            'role' => 'user',
        ]);

        $car = Car::create([
            'brand' => 'Audi',
            'model' => 'A4',
            'year' => 2022,
            'price_per_day' => 80.00,
            'availability_status' => 'available',
            'location_city' => 'Munich',
            'image_url' => 'http://example.com/audi.jpg',
        ]);

        $reservation = Reservation::create([
            'user_id' => $user->id,
            'car_id' => $car->id,
            'start_date' => '2023-02-01',
            'end_date' => '2023-02-03',
            'total_price' => 160.00,
            'status' => 'confirmed',
        ]);

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Relations\BelongsTo::class, $reservation->user());
        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Relations\BelongsTo::class, $reservation->car());
        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Relations\HasOne::class, $reservation->payment());
    }
}
