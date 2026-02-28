@extends('adminlte::page')

@section('title', 'Báo cáo doanh số')

@section('content_header')
    <h1>Báo cáo doanh số</h1>
@stop

@section('content') 
	<div id="app">
		<report-saleproduct></report-saleproduct>
	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js') 
	<script type="text/javascript">
		window.all_product = {!! json_encode($all_product)!!};	
		window.account_setting = {!! json_encode($account_setting) !!};
	</script> 
	<script src="/js/report.js"></script>
	
@stop