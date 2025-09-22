<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InvestorFavoruitesIdea extends Model
{
    use HasFactory;

    protected $fillable = ['investor_id', 'creator_id', 'create_idea_id'];

    public function investor()
    {
        return $this->belongsTo(User::class, 'investor_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function createIdea()
    {
        return $this->belongsTo(CreateIdea::class, 'create_idea_id');
    }
}
