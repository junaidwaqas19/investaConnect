<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class IdeaProposalRequest extends Model
{
    use HasFactory;

    protected $fillable = ['create_idea_id', 'creator_id', 'investor_id', 'royalties_request'];

    public function idea()
    {
        return $this->belongsTo(CreateIdea::class,'create_idea_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'creator_id');
    }

    public function investor()
    {
        return $this->belongsTo(User::class, 'investor_id');
    }
}
