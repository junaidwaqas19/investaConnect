<?php

namespace App\Http\Controllers\Creator;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\CreateIdea;

use App\Http\Resources\Creator\CreateIdeaResource;


class CreatorIdeaListController extends Controller
{
    public function index($id){

        try {
            return  CreateIdeaResource::Collection(
                CreateIdea::where('creator_id',$id)->
                orderBy('created_at', 'desc')->get()
            );
             
             
         } catch (\Exception $e) {
             return response()->json([
                 'success' => false,
                 'message' => $e->getMessage(),
             ], 422);
         }

    }
}
