<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
 public function up(): void {
  Schema::table('users', fn (Blueprint $table) => $table->string('role', 24)->default('passenger')->index());
  DB::table('users')->whereIn('id', DB::table('trips')->select('driver_id'))->update(['role'=>'driver']);
 }
 public function down(): void {
  Schema::table('users', function (Blueprint $table) { $table->dropIndex(['role']); $table->dropColumn('role'); });
 }
};
