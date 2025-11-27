<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\Car;

class CarTest extends TestCase
{
    public function test_car_creation()
    {
        $car = Car::create([
            'brand' => 'Toyota',
            'model' => 'Camry',
            'year' => 2020,
            'price_per_day' => 50.00,
            'availability_status' => 'available',
            'location_city' => 'New York',
            'image_url' => 'http://example.com/image.jpg',
        ]);

        $this->assertInstanceOf(Car::class, $car);
        $this->assertEquals('Toyota', $car->brand);
        $this->assertDatabaseHas('cars', ['brand' => 'Toyota']);
    }

    public function test_fillable_attributes()
    {
        $data = [
            'brand' => 'Honda',
            'model' => 'Civic',
            'year' => 2019,
            'price_per_day' => 45.00,
            'availability_status' => 'rented',
            'location_city' => 'Los Angeles',
            'image_url' => 'http://example.com/honda.jpg',
        ];

        $car = new Car($data);
        $this->assertEquals($data['brand'], $car->brand);
        $this->assertEquals($data['model'], $car->model);
        $this->assertEquals($data['year'], $car->year);
        $this->assertEquals($data['price_per_day'], $car->price_per_day);
        $this->assertEquals($data['availability_status'], $car->availability_status);
        $this->assertEquals($data['location_city'], $car->location_city);
        $this->assertEquals($data['image_url'], $car->image_url);
    }

    public function test_relationships()
    {
        $car = Car::create([
            'brand' => 'Ford',
            'model' => 'Focus',
            'year' => 2018,
            'price_per_day' => 40.00,
            'availability_status' => 'available',
            'location_city' => 'Chicago',
            'image_url' => 'http://example.com/ford.jpg',
        ]);

        $this->assertInstanceOf(\Illuminate\Database\Eloquent\Relations\HasMany::class, $car->reservations());
    }
}
