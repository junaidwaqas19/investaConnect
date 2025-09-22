<?php

namespace App\Http\Controllers\Investor;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Notifications\ProposalRequestNotification;
use App\Models\{IdeaProposalRequest,User};

class IdeaProposalRequestController extends Controller
{
    public function index($id){
        // Fetch IdeaProposalRequest instances with associated investor details
        $data = IdeaProposalRequest::with('investor')
            ->where('create_idea_id', $id)
            ->orderBy('created_at','desc')
            ->get();
        
        // Use the map method to transform the collection
        $formattedData = $data->map(function ($request) {
            // Access investor details and royalties_request for each request
            $investorId = $request->investor->id;
            $investorName = $request->investor->name;
            $investorEmail = $request->investor->email;
            $royaltiesRequest = $request->royalties_request;
            $notification_id = $request->id;
    
            // Return the formatted data
            return [
                'id' => $investorId,
                'name' => $investorName,
                'email' => $investorEmail,
                'royalties' => $royaltiesRequest,
                'notification_id' => $notification_id,
            ];
        });
    
        // Return the formatted data as JSON response
        return response()->json($formattedData);
    }
    public function fetchReadList($id){
    
          // Fetch IdeaProposalRequest instances with associated investor details
          $data = IdeaProposalRequest::with('investor')
          ->where('creator_idea',$id)
          ->where('status', 'read')
          ->orderBy('created_at','desc')
          ->get();
      
      // Use the map method to transform the collection
      $formattedData = $data->map(function ($request) {
          // Access investor details and royalties_request for each request
          $investorId = $request->investor->id;
          $investorName = $request->investor->name;
          $investorEmail = $request->investor->email;
          $royaltiesRequest = $request->royalties_request;
          $notification_id = $request->id;
  
          // Return the formatted data
          return [
              'id' => $investorId,
              'name' => $investorName,
              'email' => $investorEmail,
              'royalties' => $royaltiesRequest,
              'notification_id' => $notification_id,
          ];
      });
  
      // Return the formatted data as JSON response
      return response()->json($formattedData);
     }
        public function store(Request $request)
    {
        $request->validate([
            'royalties' => 'required',
        ]);

        $proposalRequest = IdeaProposalRequest::create([
            'create_idea_id'    => $request->idea_id,
            'creator_id'        => $request->creator_id,
            'investor_id'       => $request->investor_id,
            'royalties_request' => $request->royalties,
         ]);         
          

        $creator = User::find($request->creator_id);
        
        return response()->json(['message' => 'Proposal request sent successfully!'], 201);
    }
    

    
}

