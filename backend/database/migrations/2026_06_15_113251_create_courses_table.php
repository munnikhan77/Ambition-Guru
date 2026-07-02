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
        Schema::create("courses", function (Blueprint $table) {
            $table->id();

            // Custom fields

            $table->string('title');
            $table->string('slug')->unique();
            $table->string('abbreviation');
            $table->string('university');
            $table->string('degree_level');
            $table->tinyInteger('duration_year');
            $table->tinyInteger('semesters_count');
            $table->string('field');
            $table->json('skills_gained');
            $table->json('career_opportunities');
            $table->json('learning_approach');
            $table->json('industry_demand');
            $table->json('contents');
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
        Schema::dropIfExists('courses');
    }
};
