<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Account; 
class CreateLogTable extends Migration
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

            $table_name = $account->id.'_log';
             

            Schema::create($table_name, function (Blueprint $table) {
                $table->id();
                $table->string('description');
                $table->unsignedBigInteger('object_id');
                $table->integer('user_id')->nullable()->index();
                $table->string('type')->index();
                $table->timestamps();
            });
         
           
        }
         
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('log');
    }
}
