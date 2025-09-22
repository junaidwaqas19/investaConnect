<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CreateIdea extends Model
{
    use HasFactory;
    protected $fillable =['idea_title',
                         'description',
                         'idea_category',
                         'price_of_idea',
                         'royalites',
                         'file_attachment',
                         'project_compliation_date',
                         'creator_id'];

    public function User(){
        return $this->belongsTo(User::class,'creator_id');
    }

    
}
