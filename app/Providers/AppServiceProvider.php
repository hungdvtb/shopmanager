<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {    
        DB::listen(function ($query) {
            $sql = $query->sql;
            $bindings = json_encode($query->bindings);
            $time = $query->time; // milliseconds

            $log = "[{$time} ms] {$sql} | bindings: {$bindings}";
            Log::channel('sqllog')->info($log);
        });
      

        Schema::defaultStringLength(191);
    }
}
