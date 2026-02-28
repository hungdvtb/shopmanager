<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Account; 
class UpdateOrderTableFormOutPutId extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        $all_account = Account::all();
        foreach($all_account as $account){

            $table_name = $account->id.'_order';
            if(Schema::hasTable($table_name)){

                Schema::table($table_name, function (Blueprint $table) {
                     $table->unsignedBigInteger('form_purchase_id')->nullable()->index();
                    
                });
            }
           
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        //
    }
}
