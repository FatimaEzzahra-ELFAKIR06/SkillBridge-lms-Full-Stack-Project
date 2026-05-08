<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Instructor Dashboard</title>
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
</head>
<body>
<div class="container">
    @include('instructor.partials.header')

    @if ($message = Session::get('success'))
        <div class="alert alert-success">✓ {{ $message }}</div>
    @endif

    @if ($message = Session::get('error'))
        <div class="alert alert-danger">✗ {{ $message }}</div>
    @endif

    <div class="main-content">
        @include('instructor.partials.crsList')

        <div class="form-section">
            @include('instructor.partials.createForm')
            @include('instructor.partials.editForm')
        </div>
    </div>
</div>

@include('instructor.scripts.daScrpits')
</body>
</html>
