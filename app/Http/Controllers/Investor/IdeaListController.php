<?php

namespace App\Http\Controllers\Investor;

use App\Http\Controllers\Controller;
use App\Http\Resources\Creator\CreateIdeaResource;
Use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use App\Models\CreateIdea;

class IdeaListController extends Controller
{
    public function index(){
        try {
            return  CreateIdeaResource::Collection(
              
                    CreateIdea::latest()->limit(6)->get(),
              
                
            );
             
             
         } catch (\Exception $e) {
             return response()->json([
                 'success' => false,
                 'message' => $e->getMessage(),
             ], 422);
         }

    }
    
}
