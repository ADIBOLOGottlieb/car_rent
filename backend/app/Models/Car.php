<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    use HasFactory;

    protected $fillable = [
        'brand',
        'model',
        'year',
        'price_per_day',
        'availability_status',
        'location_city',
        'image_url',
    ];

    protected function casts(): array
    {
        return [
            'price_per_day' => 'decimal:2',
            'year' => 'integer',
        ];
    }

    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }
}
