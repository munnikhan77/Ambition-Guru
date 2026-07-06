<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\User;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("settings", function (Blueprint $table) {
            $table->id();

            // Custom fields
            $table->foreignId('parent_id')->nullable()->constrained('settings')->cascadeOnDelete();
            $table->string('group_name')->index();
            $table->string('key')->unique();
            $table->string('value')->nullable();
            $table->string('label')->nullable();
            $table->string('type')->default('string');
            $table->string('options')->nullable();
            $table->foreignIdFor(User::class, 'created_by')->index()->nullable();
            $table->foreignIdFor(User::class, 'updated_by')->index()->nullable();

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
        Schema::dropIfExists('settings');
    }
};
