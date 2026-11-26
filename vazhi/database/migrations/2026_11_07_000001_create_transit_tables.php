<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
    public function up(): void {
        Schema::create('trips', function (Blueprint $table) {
            $table->id();
            $table->foreignId('driver_id')->constrained('users');
            $table->string('route_number');
            $table->string('origin');
            $table->string('destination');
            $table->string('operator');
            $table->string('type');
            $table->string('registration');
            $table->string('service');
            $table->time('departure');
            $table->time('arrival');
            $table->unsignedInteger('fare');
            $table->unsignedInteger('duration');
            $table->unsignedInteger('delay_minutes')->default(0);
            $table->string('status')->default('Scheduled');
            $table->string('current_stop')->nullable();
            $table->json('stops');
            $table->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('trips'); }
};
