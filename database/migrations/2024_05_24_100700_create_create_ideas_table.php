<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Schema\ForeignIdColumnDefinition;
use Illuminate\Database\Schema\ForeignKeyDefinition;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('create_ideas', function (Blueprint $table) {
            $table->id();
            $table->string('idea_title');
            $table->string('slug_name');
            $table->enum('idea_category',['technology','e-commerce','health-care','finance','real-state','art-and-design']);                      
            $table->longText('description');
            $table->decimal('price_of_idea');
            $table->string('royalites');
            $table->string('file_attachment');
            $table->string('project_compliation_date');
            $table->foreignIdFor(\App\Models\User::class,'creator_id');
            $table->timestamps();      
                    
                    
                    
                    
            
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('create_ideas');
    }
};
