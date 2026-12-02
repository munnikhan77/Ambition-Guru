<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("student_speaks", function (Blueprint $table) {
            // Custom fields
            $table->id();
            $table->string('slug')->unique();
            $table->string('student_name');
            $table->string('program');
            $table->string('description');
            $table->tinyInteger('status')->default(1);
            

            // Default columns
            $table->json('extra')->nullable();
            $table->softDeletes();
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
        Schema::dropIfExists('student_speaks');
    }
};
