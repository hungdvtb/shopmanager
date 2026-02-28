@extends('layouts.mainlayout')
 
@section('title', 'Quản lý tài khoản')
 

@section('content') 
	<div id="application"> 
		<account-list></account-list>
	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js') 
	<script src="/js/user.js"></script>
	 
@stop