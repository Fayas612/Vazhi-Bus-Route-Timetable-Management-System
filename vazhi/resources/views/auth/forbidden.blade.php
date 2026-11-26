@extends('layouts.portal')
@section('title', 'Access required — Vazhi')
@section('content')
<div class="access-page"><header><a href="/" class="portal-back-link">← <span>Back to Vazhi</span></a><div class="portal-preferences">@include('partials.preferences')</div></header><section class="access-card"><span class="access-icon"><svg><use href="#i-shield"/></svg></span><div class="auth-step-label"><span></span><span>ADMIN WORKSPACE</span></div><h1>Administrator access required.</h1><p>This account cannot open the admin workspace. Sign in with an administrator account to continue.</p><a href="/" class="portal-primary">Back to Vazhi <svg><use href="#i-arrow"/></svg></a><button type="button" class="portal-secondary" data-logout-redirect="/admin/login">Use another account</button></section></div>
@endsection
