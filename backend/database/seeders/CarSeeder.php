<?php

namespace Database\Seeders;

use App\Models\Car;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;

class CarSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $faker = Faker::create();

        $brands = ['Toyota', 'BMW', 'Mercedes-Benz', 'Ford', 'Honda', 'Audi', 'Volkswagen', 'Nissan', 'Chevrolet', 'Hyundai'];
        $cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'];

        for ($i = 0; $i < 20; $i++) {
            Car::create([
                'brand' => $faker->randomElement($brands),
                'model' => $faker->word . ' ' . $faker->numberBetween(1, 10),
                'year' => $faker->numberBetween(2018, 2023),
                'price_per_day' => $faker->randomFloat(2, 50, 200),
                'availability_status' => $faker->boolean(80), // 80% available
                'location_city' => $faker->randomElement($cities),
                'image_url' => $faker->imageUrl(640, 480, 'cars', true),
            ]);
        }
    }
}
