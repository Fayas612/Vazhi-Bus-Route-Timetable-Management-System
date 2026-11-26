<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
class Trip extends Model {
    protected $fillable = ['status', 'delay_minutes', 'current_stop'];
    protected function casts(): array { return ['stops'=>'array', 'delay_minutes'=>'integer', 'driver_id'=>'integer']; }
}
