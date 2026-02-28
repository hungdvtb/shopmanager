<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateTableBilling extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('billing_account', function (Blueprint $table) {
            $table->integer('order_addition')->nullable();
            $table->integer('user_addition')->nullable();
            $table->string('billing_code')->nullable();
            $table->integer('plan')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('billing_account', function (Blueprint $table) {
            //
        });
    }
}
