<?php
namespace Tests\Feature;
use App\Models\User;
use App\Models\Trip;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;
class AccountsAdminTest extends TestCase {
 use RefreshDatabase;
 protected function setUp(): void { parent::setUp();$this->seed(DatabaseSeeder::class); }
 private function registration(array $changes=[]): array {return array_merge(['name'=>'Test Traveller','email'=>'traveller@example.com','password'=>'TravelPass2026','password_confirmation'=>'TravelPass2026','account_type'=>'passenger'],$changes);}
 public function test_registration_and_login_pages_render(): void {
  $this->get('/register')->assertOk()->assertSee('Create your account.')->assertSee('registration-form');
  $this->get('/login')->assertOk();$this->get('/admin/login')->assertOk()->assertSee('Sign in to admin');
 }
 public function test_registration_creates_a_hashed_passenger_and_signs_in(): void {
  $this->postJson('/register',$this->registration())->assertCreated()->assertJsonPath('redirect','/');
  $user=User::where('email','traveller@example.com')->firstOrFail();$this->assertAuthenticatedAs($user);
  $this->assertSame('passenger',$user->role);$this->assertTrue(Hash::check('TravelPass2026',$user->password));
  $this->get('/')->assertOk()->assertSee('Test Traveller');$this->get('/admin')->assertForbidden();
 }
 public function test_driver_registration_needs_admin_approval(): void {
  $this->postJson('/register',$this->registration(['account_type'=>'driver']))->assertCreated();
  $user=User::where('email','traveller@example.com')->firstOrFail();$this->assertSame('pending_driver',$user->role);
  $this->postJson('/driver/trips/'.Trip::first()->id,[])->assertForbidden();
 }
 public function test_public_registration_cannot_create_an_admin(): void {
  $this->postJson('/register',$this->registration(['role'=>'admin']))->assertUnprocessable()->assertJsonValidationErrors('role');
  $this->assertDatabaseMissing('users',['email'=>'traveller@example.com']);
 }
 public function test_duplicate_email_and_unconfirmed_password_are_rejected(): void {
  $this->postJson('/register',$this->registration(['email'=>'driver@vazhi.test']))->assertUnprocessable()->assertJsonValidationErrors('email');
  $this->postJson('/register',$this->registration(['password_confirmation'=>'DifferentPass2026']))->assertUnprocessable()->assertJsonValidationErrors('password');
 }
 public function test_admin_routes_require_authentication_and_admin_role(): void {
  $this->get('/admin')->assertRedirect('/admin/login');$this->getJson('/admin/data')->assertUnauthorized();
  $this->actingAs(User::where('email','driver@vazhi.test')->first())->get('/admin')->assertForbidden();
  $this->getJson('/admin/data')->assertForbidden();
  $this->postJson('/admin/trips/'.Trip::first()->id,[])->assertForbidden();
 }
 public function test_admin_login_and_dashboard_data_are_available(): void {
  $this->postJson('/login',['email'=>'admin@vazhi.test','password'=>'VazhiAdmin!2026','workspace'=>'admin'])->assertOk()->assertJsonPath('redirect','/admin');
  $this->get('/admin')->assertOk()->assertSee('Good journeys, well managed.');
  $this->getJson('/admin/data')->assertOk()->assertJsonCount(8,'trips')->assertJsonMissingPath('users.0.password');
 }
 public function test_driver_cannot_use_admin_login(): void {
  $this->postJson('/login',['email'=>'driver@vazhi.test','password'=>'VazhiDemo!2026','workspace'=>'admin'])->assertUnprocessable();$this->assertGuest();
 }
 public function test_admin_can_approve_only_pending_drivers(): void {
  $pending=User::factory()->create();$pending->forceFill(['role'=>'pending_driver'])->save();
  $this->actingAs(User::where('role','admin')->first())->postJson('/admin/users/'.$pending->id.'/approve',[])->assertOk();
  $this->assertSame('driver',$pending->fresh()->role);
  $this->postJson('/admin/users/'.$pending->id.'/approve',[])->assertStatus(409);
  $passenger=User::factory()->create();$this->postJson('/admin/users/'.$passenger->id.'/approve',[])->assertStatus(409);
  $this->assertSame('passenger',$passenger->fresh()->role);
 }
 public function test_admin_service_updates_persist_and_pending_drivers_cannot_be_assigned(): void {
  $trip=Trip::first();$driver=User::where('role','driver')->first();
  $payload=['status'=>'At stop','current_stop'=>$trip->stops[1]['name'],'delay_minutes'=>7,'fare'=>500,'driver_id'=>$driver->id];
  $this->actingAs(User::where('role','admin')->first())->postJson('/admin/trips/'.$trip->id,$payload)->assertOk();
  $this->assertDatabaseHas('trips',['id'=>$trip->id,'fare'=>500,'delay_minutes'=>7]);
  $passenger=User::factory()->create();$payload['driver_id']=$passenger->id;
  $this->postJson('/admin/trips/'.$trip->id,$payload)->assertUnprocessable()->assertJsonValidationErrors('driver_id');
 }

 public function test_registration_normalizes_email_and_rejects_non_string_email(): void {
  $this->postJson('/register',$this->registration(['email'=>['bad']]))->assertUnprocessable()->assertJsonValidationErrors('email');
  $this->postJson('/register',$this->registration(['email'=>'Traveller@Example.com']))->assertCreated();
  $this->assertDatabaseHas('users',['email'=>'traveller@example.com','role'=>'passenger']);
 }
 public function test_login_accepts_the_normalized_email_address(): void {
  $this->postJson('/login',['email'=>'DRIVER@VAZHI.TEST','password'=>'VazhiDemo!2026'])->assertOk()->assertJsonPath('role','driver');
 }
}
