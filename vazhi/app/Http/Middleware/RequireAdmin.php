<?php
namespace App\Http\Middleware;
use Closure;
use Illuminate\Http\Request;
class RequireAdmin {
 public function handle(Request $request, Closure $next) {
  if ($request->user()?->role !== 'admin') {
   if ($request->expectsJson()) abort(403);
   return response()->view('auth.forbidden', [], 403);
  }
  return $next($request);
 }
}
