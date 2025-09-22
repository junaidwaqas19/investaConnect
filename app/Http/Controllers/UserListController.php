<?php

namespace App\Http\Controllers;

use App\Http\Resources\UserListResource;
use Illuminate\Http\Request;
use App\Models\User;

class UserListController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index($user_role)
    {
        try {
            return  UserListResource::Collection(
                 User::CreatorList($user_role),
            );
             
             
         } catch (\Exception $e) {
             return response()->json([
                 'success' => false,
                 'message' => $e->getMessage(),
             ], 422);
         }
    }    
    }

    

