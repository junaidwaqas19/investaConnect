<?php

namespace App\Http\Resources\Creator;

use App\Models\{InvestorFavoruitesIdea,IdeaProposalRequest};
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CreateIdeaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'            => $this->id, 
            'title'         => $this->idea_title,
            'slug_name'     => $this->slug_name,
            'category'      => $this->idea_category,
            'description'   => $this->description,
            'price'         => intval($this->price_of_idea),
            'creator_name'  => $this->user->name,
            'creator_id'    => $this->creator_id,
            'royalities'    => $this->royalites,
            'display_image' => $this->file_attachment,
            'ideaCompletionDate'=> $this->project_compliation_date,
            'favourtes'         => InvestorFavoruitesIdea::where('create_idea_id', $this->id)->exists() ? 'yes' : 'no',
            'investor_request'  => IdeaProposalRequest::where('create_idea_id', $this->id)->exists()? 'yes' : 'no',
            
            'dateTime'     => $this->time_stamps,
        ];
    }
}
