<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Account; 
class CreateIsCreatedFormPurchase extends Migration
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
                    $table->integer('is_created_form_purchase')->default(0); 
                    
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
        Schema::dropIfExists('is_created_form_purchase');
    }
}
