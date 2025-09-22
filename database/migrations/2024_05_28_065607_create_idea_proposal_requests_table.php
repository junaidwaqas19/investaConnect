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
        Schema::create('idea_proposal_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(\App\Models\CreateIdea::class,'create_idea_id');
            $table->foreignIdFor(\App\Models\User::class,'creator_id');
            $table->foreignIdFor(\App\Models\User::class,'investor_id');
            $table->integer('royalties_request');
            $table->enum('status',['read','unread'])->default('unread');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('idea_proposal_requests');
    }
};
