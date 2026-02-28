@extends('adminlte::page')

@section('title', 'Xuất nhập hàng')

@section('content_header')
    <h1>Dữ liệu quảng cáo</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<adsdata-list></adsdata-list>
	</div> 
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js') 
	<script type="text/javascript">
		
		window.all_product = {!! json_encode($all_product) !!};
	</script>
	<script src="/js/list.js"></script>  
@stop