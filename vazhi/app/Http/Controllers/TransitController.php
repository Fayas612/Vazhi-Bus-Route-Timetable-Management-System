<?php
namespace App\Http\Controllers;
use App\Models\Trip;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
class TransitController extends Controller {
    public function index() { return view('transit', ['trips'=>Trip::orderBy('departure')->get(), 'account'=>Auth::user(), 'driver'=>Auth::user()?->role==='driver'?Auth::user():null]); }
    public function login(Request $request) {
        if (is_string($request->input('email'))) $request->merge(['email'=>\Illuminate\Support\Str::lower(trim($request->input('email')))]);
        $credentials = $request->validate(['email'=>'required|email', 'password'=>'required|string']);
        if ($request->input('workspace')==='admin') $credentials['role']='admin';
        if (!Auth::attempt($credentials)) return response()->json(['message'=>'The email or password is incorrect.'], 422);
        $request->session()->regenerate();
        return response()->json(['message'=>'Signed in successfully.','redirect'=>Auth::user()->role==='admin'?'/admin':'/','role'=>Auth::user()->role]);
    }
    public function logout(Request $request) {
        Auth::logout(); $request->session()->invalidate(); $request->session()->regenerateToken();
        return response()->json(['message'=>'Signed out.']);
    }
    public function update(Request $request, Trip $trip) {
        abort_unless($request->user()->role==='driver' && $trip->driver_id === $request->user()->id, 403);
        $data = $request->validate([
            'status'=>['required',Rule::in(['Scheduled','On route','At stop','Completed','Cancelled'])],
            'delay_minutes'=>'required|integer|min:0|max:180',
            'current_stop'=>['required',Rule::in(array_column($trip->stops, 'name'))],
        ]);
        $trip->update($data);
        return response()->json(['message'=>'Trip updated. Passengers can now see your latest status.', 'trip'=>$trip->fresh()]);
    }
}
