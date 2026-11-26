<?php
namespace Tests\Feature;
use App\Models\Trip;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
class TransitTest extends TestCase {
 use RefreshDatabase;
 protected function setUp(): void { parent::setUp(); $this->seed(DatabaseSeeder::class); }
 public function test_passenger_can_view_app_and_daily_services(): void {
  $this->get('/')->assertOk()->assertSee('Your next journey starts here');
  $this->getJson('/data/trips')->assertOk()->assertJsonCount(8)->assertJsonFragment(['destination'=>'Kandy']);
 }
 public function test_driver_can_sign_in_and_publish_an_update(): void {
  $this->postJson('/login',['email'=>'driver@vazhi.test','password'=>'VazhiDemo!2026'])->assertOk();
  $trip=Trip::first();
  $this->postJson('/driver/trips/'.$trip->id,['status'=>'At stop','delay_minutes'=>12,'current_stop'=>$trip->stops[1]['name']])->assertOk();
  $this->assertDatabaseHas('trips',['id'=>$trip->id,'delay_minutes'=>12,'status'=>'At stop']);
  $this->getJson('/data/trips')->assertJsonFragment(['id'=>$trip->id,'delay_minutes'=>12]);
 }
 public function test_guest_cannot_update_a_trip(): void {
  $this->postJson('/driver/trips/'.Trip::first()->id,['status'=>'Cancelled'])->assertUnauthorized();
 }
 public function test_driver_cannot_update_another_drivers_trip(): void {
  $other=User::factory()->create();
  $this->actingAs($other)->postJson('/driver/trips/'.Trip::first()->id,['status'=>'Cancelled'])->assertForbidden();
 }
 public function test_driver_updates_reject_invalid_stop_status_and_delay(): void {
  $this->actingAs(User::where('email','driver@vazhi.test')->first())->postJson('/driver/trips/'.Trip::first()->id,['status'=>'Flying','delay_minutes'=>-1,'current_stop'=>'Unknown stop'])->assertUnprocessable()->assertJsonValidationErrors(['status','delay_minutes','current_stop']);
 }
 public function test_invalid_credentials_are_rejected(): void {
  $this->postJson('/login',['email'=>'driver@vazhi.test','password'=>'wrong'])->assertUnprocessable();
 }
}
