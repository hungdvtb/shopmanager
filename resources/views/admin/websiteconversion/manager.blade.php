@extends('adminlte::page')

@section('title', 'Quản lý đồng bộ website')

@section('content_header')
    <h1>Quản lý đồng bộ website</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<conversion-setting></conversion-setting>

	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js')
	 
	<script type="text/javascript">
		
		window.conversion_setting = {!! json_encode($conversion_setting) !!};
	</script> 
	<script src="/js/list.js"></script>
	


@stop