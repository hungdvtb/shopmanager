<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class RoleProvider extends ServiceProvider
{
    /**
     * Register services.
     *
     * @return void
     */
    public function register()
    {
        
         $this->app->singleton( 
            'Spatie\Permission\Models\Role',  
            'App\Model\Role'
        );
         $this->app->singleton( 
            'Spatie\Permission\Models\Permission', 
            'App\Model\Permission'
        );
         $this->app->singleton('App\Traits\Test1','App\Traits\Test2');
        
    }

    /**
     * Bootstrap services.
     *
     * @return void
     */
    public function boot()
    {
        //
    }
}
