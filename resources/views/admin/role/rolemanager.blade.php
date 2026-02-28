@extends('adminlte::page')

@section('title', 'Quản lý phân quyền')

@section('content_header')
    <h1>Quản lý phân quyền</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<role-list></role-list>
	</div>
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css">
@stop

@section('js')
	<script type="text/javascript">
		window.allRoles = {!!json_encode($all_role)!!};
	</script>
	
	<script src="/js/admin.js"></script>
@stop