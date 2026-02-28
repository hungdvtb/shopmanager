<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head> 
	<link rel="icon" type="image/png" href="https://hungdv01.s3-ap-southeast-1.amazonaws.com/logo.png"/>
	<title> 
        @yield('title', 'Quicksales Admin Manager') 
    </title>
    @yield('css') 

</head>

<body >
 
    @yield('content')

    <script src="/vendor/jquery/jquery.min.js"></script>
    @yield('js')
</body>

</html>
