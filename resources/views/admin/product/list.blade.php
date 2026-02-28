@extends('adminlte::page')

@section('title', 'Quản lý sản phẩm')

@section('content_header')
    <h1>Quản lý sản phẩm</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<product-list></product-list>
	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js')
	<script type="text/javascript">
		
		window.account_setting = {!! json_encode($account_setting) !!};
	</script> 
	<script src="/js/list.js"></script>
	


@stop