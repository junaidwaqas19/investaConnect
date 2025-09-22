<?php

namespace App\Http\Controllers\Investor;

use App\Http\Controllers\Controller;
use App\Http\Resources\InvestorFavoruiteIdeaResource;
use App\Models\InvestorFavoruitesIdea;
use Illuminate\Http\Request;

class InvestorFavoruiteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        
        try {
            return  InvestorFavoruiteIdeaResource::Collection(
                InvestorFavoruitesIdea::with('createIdea','creator','investor')->orderBy('created_at', 'desc')->get()
            );
             
             
         } catch (\Exception $e) {
             return response()->json([
                 'success' => false,
                 'message' => $e->getMessage(),
             ], 422);
         }

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try{
        InvestorFavoruitesIdea::insert([
            'creator_id'     => $request->creator_id,
            'create_idea_id'     => $request->idea_id,
            'investor_id' => $request->investor_id,
        ]);

        return response('Idea added as favrourtie  successfully.', 200);
        
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => $e->getMessage(),
        ], 422);
    }
      
        
    }

    /**
     * Display the specified resource.
     */

    
    public function destroy(InvestorFavoruitesIdea $investorFavoruitesIdea)
    {
        try{
            $investorFavoruitesIdea->delete();
             
            return response('Favourite Idea created successfully.', 200);
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }
}
