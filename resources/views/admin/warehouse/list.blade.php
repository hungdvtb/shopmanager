@extends('adminlte::page')

@section('title', 'Cài đặt kho')

@section('content_header')
    <h1>Cài đặt kho</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<warehouse-setting></warehouse-setting>

	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js') 
<script type="text/javascript">
		window.list_warehouse = {!! $list_warehouse !!};
	</script>
	<script src="/js/list.js"></script> 

@stop