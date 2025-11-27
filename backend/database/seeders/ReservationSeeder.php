<?php

namespace Database\Seeders;

use App\Models\Reservation;
use App\Models\User;
use App\Models\Car;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;
use Carbon\Carbon;

class ReservationSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        $users = User::all();
        $cars = Car::all();
        $statuses = ['pending', 'confirmed', 'cancelled'];

        for ($i = 0; $i < 30; $i++) {
            $user = $faker->randomElement($users);
            $car = $faker->randomElement($cars);

            $startDate = $faker->dateTimeBetween('-1 month', '+1 month');
            $endDate = $faker->dateTimeBetween($startDate, $startDate->format('Y-m-d H:i:s') . ' +1 week');

            $days = Carbon::parse($startDate)->diffInDays(Carbon::parse($endDate)) + 1;
            $totalPrice = $car->price_per_day * $days;

            Reservation::create([
                'user_id' => $user->id,
                'car_id' => $car->id,
                'start_date' => $startDate,
                'end_date' => $endDate,
                'total_price' => $totalPrice,
                'status' => $faker->randomElement($statuses),
            ]);
        }
    }
}
