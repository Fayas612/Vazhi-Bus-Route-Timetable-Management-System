<!DOCTYPE html>
<html lang="en" data-page-title="@yield('title', 'Vazhi')">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="csrf-token" content="{{ csrf_token() }}"><meta name="theme-color" content="#126b58"><title>@yield('title', 'Vazhi')</title><link rel="icon" href="/icon.svg" type="image/svg+xml"><script src="/theme.js"></script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Noto+Sans+Sinhala:wght@400;500;600;700&display=swap" rel="stylesheet"><link rel="stylesheet" href="/app.css"><link rel="stylesheet" href="/theme.css"><link rel="stylesheet" href="/portal.css"></head>
<body class="portal-body @yield('body-class')">
@include('partials.icons')
@yield('content')
<div class="portal-toast" id="portal-toast" role="status"></div>
<script src="/account-languages.js" defer></script><script src="/i18n.js" defer></script><script src="/portal.js" defer></script>
@yield('scripts')
</body></html>
