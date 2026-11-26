<?php
namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
class AccountController extends Controller {
 public function registerPage() { return view('auth.register'); }
 public function loginPage(Request $request) { return view('auth.login', ['adminMode'=>$request->routeIs('admin.login')]); }
 public function register(Request $request) {
  if (is_string($request->input('email'))) $request->merge(['email'=>Str::lower(trim($request->input('email')))]);
  $data=$request->validate([
   'name'=>['required','string','max:100'],
   'email'=>['required','email','max:254','unique:users,email'],
   'password'=>['required','string','confirmed','max:128',Password::min(10)->letters()->numbers()],
   'account_type'=>['required','in:passenger,driver'],
   'role'=>['prohibited'],
  ],[
   'name.required'=>'Enter your full name.', 'name.max'=>'Use 100 characters or fewer.',
   'email.required'=>'Enter your email address.', 'email.email'=>'Enter a valid email address.', 'email.unique'=>'This email address is already registered.',
   'password.required'=>'Enter a password.', 'password.confirmed'=>'The passwords do not match.', 'password.min'=>'Use at least 10 characters.',
   'password.letters'=>'Include at least one letter.', 'password.numbers'=>'Include at least one number.',
   'account_type.required'=>'Choose passenger or driver.', 'account_type.in'=>'Choose passenger or driver.', 'role.prohibited'=>'Administrator access cannot be requested here.',
  ]);
  $user=User::create(['name'=>$data['name'],'email'=>$data['email'],'password'=>$data['password']]);
  $user->role=$data['account_type']==='driver'?'pending_driver':'passenger';
  $user->save();
  Auth::login($user);
  $request->session()->regenerate();
  return response()->json(['message'=>'Your account is ready.','redirect'=>'/'],201);
 }
}
