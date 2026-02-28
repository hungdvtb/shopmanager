@extends('adminlte::page')

@section('title', 'Cài đặt cấu hình vận chuyển')

@section('content_header')
    <h1>Cài đặt cấu hình vận chuyển</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<transport-setting></transport-setting>

	</div>
 
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css"> 
    <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@mdi/font@5.x/css/materialdesignicons.min.css" rel="stylesheet">
@stop

@section('js') 
<script type="text/javascript">
		window.list_trans = {!! json_encode($list_trans) !!};
	</script>
	<script src="/js/list.js"></script> 

@stop