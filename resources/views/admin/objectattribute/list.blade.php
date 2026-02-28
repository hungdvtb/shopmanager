@extends('adminlte::page')

@section('title')
{{$title}}
@stop
@section('content_header')
    <h1>{{$title}}</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<attribute-list></attribute-list>

		@if($is_order)
			<order-setting></order-setting>
		@endif
	</div>
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css">
@stop

@section('js')
	<script type="text/javascript">
		
		window.type_attributes = {!! json_encode($type_attributes) !!};
		window.object_type = '{{ $type}}';
		window.order_status = {!!$order_status!!};
		window.base_attribute = {!! $base_attribute !!};
		window.account_setting = {!! json_encode($account_setting) !!};
	</script>
	
	<script src="/js/admin.js"></script>
@stop