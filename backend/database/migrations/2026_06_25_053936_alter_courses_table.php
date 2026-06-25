<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            // Make these OPTIONAL:
            $table->string('degree_level')->nullable()->change();
            $table->tinyInteger('duration_year')->nullable()->change();
            $table->tinyInteger('semesters_count')->nullable()->change();
            $table->json('skills_gained')->nullable()->change();
            $table->json('career_opportunities')->nullable()->change();
            $table->json('learning_approach')->nullable()->change();
            $table->json('industry_demand')->nullable()->change();
            $table->json('contents')->nullable()->change();
            $table->tinyInteger('status')->default(0)->change();
        });
    }

    public function down(): void
    {
        Schema::table('courses', function (Blueprint $table) {
            $table->string('degree_level')->nullable(false)->change();
            $table->tinyInteger('duration_year')->nullable(false)->change();
            $table->tinyInteger('semesters_count')->nullable(false)->change();
            $table->json('skills_gained')->nullable(false)->change();
            $table->json('career_opportunities')->nullable(false)->change();
            $table->json('learning_approach')->nullable(false)->change();
            $table->json('industry_demand')->nullable(false)->change();
            $table->json('contents')->nullable(false)->change();
            $table->tinyInteger('status')->default(1)->change();
        });
    }
};