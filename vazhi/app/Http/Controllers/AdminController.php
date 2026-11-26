<?php
namespace App\Http\Controllers;
use App\Models\Trip;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class AdminController extends Controller {
 private function snapshot(): array {
  return ['trips'=>Trip::orderBy('departure')->get(), 'users'=>User::select('id','name','email','role','created_at')->orderByDesc('created_at')->get()];
 }
 public function index() { return view('admin.dashboard', ['snapshot'=>$this->snapshot()]); }
 public function data() { return response()->json($this->snapshot()); }
 public function approve(User $user) {
  $updated=User::whereKey($user->id)->where('role','pending_driver')->update(['role'=>'driver','updated_at'=>now()]);
  abort_unless($updated===1,409,'This driver request has already been reviewed.');
  return response()->json(['message'=>'Driver access approved.']);
 }
 public function update(Request $request, Trip $trip) {
  $data=$request->validate([
   'status'=>['required',Rule::in(['Scheduled','On route','At stop','Completed','Cancelled'])],
   'current_stop'=>['required',Rule::in(array_column($trip->stops,'name'))],
   'delay_minutes'=>['required','integer','min:0','max:180'],
   'fare'=>['required','integer','min:1','max:50000'],
   'driver_id'=>['required','integer',Rule::exists('users','id')->where('role','driver')],
  ]);
  $trip->forceFill($data)->save();
  return response()->json(['message'=>'Service updated successfully.']);
 }
}
