@extends('adminlte::page')

@section('title', 'Quản lý mã tạo sản phẩm')

@section('content_header')
    <h1>Quản lý mã tạo sản phẩm</h1>
@stop

@section('content') 
	<div id="app">
		<vue-confirm-dialog></vue-confirm-dialog>
		<productcode-list></productcode-list>
	</div>
@stop

@section('css')
    <link rel="stylesheet" href="/css/admin.css">
@stop

@section('js')
	 
	<script src="/js/admin.js"></script>
@stop