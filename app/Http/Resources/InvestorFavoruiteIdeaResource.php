<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class InvestorFavoruiteIdeaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
           'id'              => $this->id,
           'idea_id'         => $this->create_idea_id,
           'image'           => $this->createIdea->file_attachment,
           'title'           => $this->createIdea->idea_title,
           'creator_id'      => $this->creator_id,
           'creator_name'    => $this->creator->name,
           'investor_id'     => $this->investor->name,
        ];
    }
}
