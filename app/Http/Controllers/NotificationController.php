<?php
namespace App\Http\Controllers;
use Illuminate\Support\Facades\DB;
use App\Models\IdeaProposalRequest;

class NotificationController extends Controller
{
    public function getNotifications($creator_id)
{
    $unreadNotifications = IdeaProposalRequest::where('creator_id', $creator_id)
        ->where('status', 'unread')
        ->with('idea') // Include idea details (name and image)
        ->select('create_idea_id', DB::raw('count(*) as unread_count'))
        ->groupBy('create_idea_id')
        ->orderBy('created_at', 'desc')
        ->get()
        ->map(function ($notification) {
            $idea = $notification->idea; // Fetch the related idea details
            return [
                'idea_id' => $idea->id,
                'idea_name' => $idea->idea_title,
                'idea_image' => $idea->file_attachment,
                'unread_count' => $notification->unread_count,
            ];
        });

    return response()->json($unreadNotifications);
}


    public function markAsRead($id)
    {
        $notification = IdeaProposalRequest::find($id);
        if ($notification) {
            $notification->status = 'read';
            $notification->save();
            return response()->json(['message' => 'Notification marked as read']);
        }
        return response()->json(['error' => 'Notification not found'], 404);
    }


}
