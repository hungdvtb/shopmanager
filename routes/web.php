<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Auth::routes();

Route::get('/', 'HomeController@index');
Route::get('/redirect', 'SocialAuthFacebookController@redirect');
Route::get('/callback', 'SocialAuthFacebookController@callback');


Route::get('logout', '\App\Http\Controllers\Auth\LoginController@logout');

Route::post('login', [\App\Http\Controllers\Auth\LoginController::class, 'login'])
            ->name('login.post');

Route::group(['auth' => []], function () {
    Route::post('/user/useraccount', 'UserController@useraccount');
    Route::post('/account/create', 'AccountController@create');
    Route::get('/account/active', 'AccountController@active');
    Route::post('/account/createbill', 'AccountController@createbill');
    Route::delete('/account/remove/{account_id}', 'AccountController@remove');
    Route::get('/account/setsession/{account_id}', 'AccountController@setsession');
	Route::get('/user/lll', 'UserController@lll');
});

Route::middleware(['auth', 'manager'])->prefix('manager')->namespace('Manager')
    ->group(function () {
        Route::get('/', 'DashboardController@index');

    });

Route::middleware(['auth', 'admin'])->prefix('admin')->namespace('Admin')
->group(function () {
        Route::get('/', 'DashboardController@index'); // form eliminar
        Route::post('/dashboard/salemonth', 'DashboardController@salemonth');
        Route::get('/test', 'DashboardController@test');
        Route::post('/upload', 'ImageController@postUpload')->name('uploadfile');
        Route::get('/warehouse/list','SettingController@warehouselist');
        Route::post('/warehouse/savewarehouse','SettingController@savewarehouse');
        Route::post('/setting/savesetting','SettingController@savesetting');
        //Helper

        Route::post('/helper/datadistrict','HelperController@datadistrict');


        Route::group(['middleware' => []], function () {
            Route::get('/ads/datalist','AdsController@datalist');
            Route::post('/ads/importdata','AdsController@importdata');
            Route::post('/ads/list','AdsController@list');
            Route::post('/ads/initproduct','AdsController@initproduct');
            Route::post('/ads/removemany','AdsController@removemany');
        });
          // trakking setting
        Route::group(['middleware' => []], function () {
            Route::get('/transport/setting','TransportSettingController@setting');
           Route::post('/transport/savesetting','TransportSettingController@savesetting');
           Route::delete('/transport/remove/{id}', 'TransportSettingController@remove');
        });
          // Conversion list order
        Route::group(['middleware' => []], function () {
            Route::get('/orderconversion','OrderConversionController@index');
            Route::post('/orderconversion/list','OrderConversionController@list');
            Route::post('/orderconversion/quickupdate','OrderConversionController@quickupdate');
            Route::delete('/orderconversion/remove/{order_id}', 'OrderConversionController@remove');
            Route::post('/orderconversion/removemany','OrderConversionController@removemany');
            Route::post('/orderconversion/addcomment','OrderConversionController@addcomment');
        });

        Route::group(['middleware' => []], function () {
            Route::get('/report/sale','ReportController@sale');
            Route::post('/report/salelist','ReportController@salelist');
            Route::get('/report/saleproduct','ReportController@saleproduct');
            Route::post('/report/saleproductlist','ReportController@saleproductlist');
            Route::post('/report/inventory','ReportController@inventory');
            Route::post('/report/inventorylist','ReportController@inventorylist');
            Route::get('/report/salebyattribute','ReportController@salebyattribute');
            Route::post('/report/stock','ReportController@stock');
        });

    //****************Account manager***************
        Route::group(['middleware' => []], function () {
            Route::get('/role/rolemanager','RoleController@rolemanager');
            Route::post('/role/rolelist','RoleController@rolelist');
            Route::post('/role/addremoverule','RoleController@addremoverule');
            Route::post('/role/roledata','RoleController@roledata');
            Route::post('/role/rulelist','RoleController@rulelist');
            Route::get('/role/detail/{role_id}','RoleController@roledetail');
            Route::get('/role/roleuser','RoleController@roleuser');
            Route::post('/role/accountuser','RoleController@accountuser');
            Route::post('/role/checkuser','RoleController@checkuser');
            Route::post('/role/adduser','RoleController@adduser');
            Route::post('/role/saverole','RoleController@saverole');
            Route::post('/role/changeroleuser','RoleController@changeroleuser');
            Route::post('/role/changestatus','RoleController@changestatus');
            Route::get('/role/permissionrole','RoleController@permissionrole');
            Route::post('/role/addremovepermission','RoleController@addremovepermission');
        });

         // Manager product code

        Route::group(['middleware' => []], function () {
            Route::get('/productcode','ProductCodeController@index');
            Route::get('/productcode/list','ProductCodeController@list');
            Route::post('/productcode/edit','ProductCodeController@edit');
            Route::post('/productcode/getdata','ProductCodeController@getdata');
        });


    // Manager attribute object order or product (....)

        Route::group(['middleware' => ['role:super_admin']], function () {
            Route::get('/objectattribute','ObjectAttributeController@index');
            Route::get('/objectattribute/typeorder','ObjectAttributeController@typeorder');
            Route::post('/objectattribute/list','ObjectAttributeController@list');
            Route::post('/objectattribute/save','ObjectAttributeController@save');
            Route::post('/objectattribute/getdata','ObjectAttributeController@getdata');
            Route::post('/objectattribute/saveattributeorder','ObjectAttributeController@saveattributeorder');
            Route::post('/objectattribute/getattributestatus','ObjectAttributeController@getattributestatus');
            Route::post('/objectattribute/update','ObjectAttributeController@update');
            Route::post('/objectattribute/saveorderstatus','ObjectAttributeController@saveorderstatus');
            Route::post('/objectattribute/savebaseattribute','ObjectAttributeController@savebaseattribute');
        });

    // Manager product
        Route::group(['middleware' => []], function () {
            Route::get('/product','ProductController@index');
            Route::get('/product/test','ProductController@indextest');
            Route::post('/product/save','ProductController@save');
            Route::post('/product/getstock','ProductController@getstock');
            Route::post('/product/list','ProductController@list');
            Route::post('/product/removemany','ProductController@removemany');
            Route::post('/product/importdata','ProductController@importdata');
            Route::delete('/product/remove/{product_id}', 'ProductController@remove');
        });
        // Manager product
        Route::group(['middleware' => []], function () {
            Route::get('/inventory','InventoryController@index');
            Route::post('/inventory/save','InventoryController@save');
            Route::post('/inventory/list','InventoryController@list');
            Route::post('/inventory/getinfo','InventoryController@getinfo');
            Route::post('/inventory/removemany','InventoryController@removemany');

             Route::post('/inventory/updateattribute','InventoryController@updateattribute');
        });

    // Manager order

        Route::group(['middleware' => []], function () {
            Route::get('/order','OrderController@index');
            Route::post('/order/save','OrderController@save');
            Route::post('/order/importdata','OrderController@importdata');
            Route::post('/order/changestatus','OrderController@changestatus');
            Route::post('/order/list','OrderController@list');
            Route::post('/order/revertdelete','OrderController@revertdelete');
            Route::post('/order/history','OrderController@history');
            Route::post('/order/deletelist','OrderController@deletelist');
            Route::post('/product/listfororder','ProductController@listfororder');
            Route::post('/order/sendtracking','OrderController@sendtracking');
            Route::post('/order/removemany','OrderController@removemany');
            Route::post('/order/removeshippment','OrderController@removeshippment');
            Route::post('/order/settracking','OrderController@settracking');
            Route::post('/order/updateattribute','OrderController@updateattribute');
            Route::post('/order/changeattribute','OrderController@changeattribute');
            Route::post('/order/listitemupdate','OrderController@listitemupdate');
            Route::post('/order/updatepriceorderitem','OrderController@updatepriceorderitem');
        });

         // Manager order trakcing


        Route::group(['middleware' => []], function () {
            Route::get('/trackingmanager','TrackingManagerController@index');
            Route::post('/trackingmanager/updatetracking','OrderController@updatetracking');
            Route::post('/trackingmanager/codchecking','OrderController@codchecking');
            Route::post('/trackingmanager/codremove','OrderController@codremove');
            Route::post('/trackingmanager/importcod','OrderController@importcod');
            Route::post('/order/addcomment','OrderController@addcomment');
            Route::post('/trackingmanager/importtracking','OrderController@importtracking');

        });

    // Manager website conversion

        Route::group(['middleware' => []], function () {
            Route::get('/websiteconversion/manager','WebsiteConversionController@manager');
            Route::post('/websiteconversion/saveinputsetting','WebsiteConversionController@saveinputsetting');
            Route::post('/websiteconversion/removelink','WebsiteConversionController@removelink');
            Route::post('/websiteconversion/savetag','WebsiteConversionController@savetag');
            Route::get('/websiteconversion/loadsetting','WebsiteConversionController@loadsetting');
            Route::post('/websiteconversion/linklist','WebsiteConversionController@linklist');
            Route::post('/websiteconversion/savelink','WebsiteConversionController@savelink');
            Route::post('/websiteconversion/savesetting','WebsiteConversionController@savesetting');
        });




});
