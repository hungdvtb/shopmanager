@extends('layouts.mainlayout')
@section('content')
	<div id="application">
		<router-view></router-view>
	</div>
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css">
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js')

	<script src="{{ mix('js/manager.js')}}"></script>

@stop
