<?php
namespace Database\Seeders;
use App\Models\User;
use Illuminate\Database\Seeder;
class AdminDemoSeeder extends Seeder {
 public function run(): void {
  if (!app()->environment(['local','testing'])) return;
  $user=User::firstOrCreate(['email'=>'admin@vazhi.test'],['name'=>'Vazhi Admin','password'=>'VazhiAdmin!2026']);
  if ($user->wasRecentlyCreated) { $user->role='admin'; $user->save(); }
  elseif ($user->role!=='admin') throw new \RuntimeException('The demo admin email belongs to a non-admin account. It was not promoted.');
 }
}
