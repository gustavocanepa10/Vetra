<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (blueprint $table) {
            $table->id();
            $table->foreignId('user_id');
            $table->foreignId('category_id');
            $table->text('description');
            $table->decimal('amount', 10,2);
            $table->date('data');



        }  );
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
