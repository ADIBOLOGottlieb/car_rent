<?php

namespace Database\Seeders;

use App\Models\Payment;
use App\Models\Reservation;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;

class PaymentSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        $confirmedReservations = Reservation::where('status', 'confirmed')->get();
        $paymentMethods = ['credit_card', 'paypal', 'bank_transfer'];
        $statuses = ['completed', 'pending', 'failed'];

        foreach ($confirmedReservations as $reservation) {
            Payment::create([
                'reservation_id' => $reservation->id,
                'amount' => $reservation->total_price,
                'payment_method' => $faker->randomElement($paymentMethods),
                'transaction_id' => $faker->uuid,
                'status' => $faker->randomElement($statuses),
            ]);
        }
    }
}
