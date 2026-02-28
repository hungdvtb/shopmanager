<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class UpdateAccountsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('accounts', function (Blueprint $table) {
            $table->integer('user_owner')->index();
            $table->integer('max_user')->default(1);
            $table->integer('max_order')->default(300);
        });


        Schema::create('billing_account', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->integer('type_billing')->nullable();
            $table->decimal('billing_total',12,0)->default(0);
            $table->integer('total_month')->nullable();
            $table->datetime('billing_date')->nullable();
            $table->integer('user_id')->index();
            $table->integer('account_id')->index();
            $table->string('note')->nullable();
            $table->string('billing_image')->nullable();
            $table->integer('status')->default(0);
        
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('accounts', function (Blueprint $table) {
            //
        });
    }
}
