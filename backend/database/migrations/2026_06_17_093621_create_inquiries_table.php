<?php

use App\Models\Course;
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
        Schema::create("inquiries", function (Blueprint $table) {
            $table->id();

            // Custom fields

            $table->string('full_name');
            $table->string('email')->nullable();
            $table->string('phone_number');
            $table->foreignIdFor(Course::class)->constrained()->cascadeOnDelete();
            $table->tinyInteger('status')->default(1);
            $table->longText('message')->nullable();
            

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
        Schema::dropIfExists('inquiries');
    }
};
