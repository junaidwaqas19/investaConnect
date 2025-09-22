<?php
namespace App\Notifications;

use App\Models\IdeaProposalRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class ProposalRequestNotification extends Notification
{
    use Queueable;

    protected $proposalRequest;

    public function __construct(IdeaProposalRequest $proposalRequest)
    {
        $this->proposalRequest = $proposalRequest;
    }

    public function via($notifiable)
    {
        return ['database'];
    }

    public function toArray($notifiable)
    {
        return [
            'proposal_request_id' => $this->proposalRequest->id,
            'idea_id' => $this->proposalRequest->create_idea_id,
            'investor_id' => $this->proposalRequest->investor_id,
            'royalties' => $this->proposalRequest->royalties,
            'message' => 'You have received a new proposal request for your idea.'
        ];
    }
}
