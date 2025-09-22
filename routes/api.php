<?php


use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserAuthController;
use App\Http\Controllers\Creator\CreateIdeaController;
use App\Http\Controllers\Creator\CreatorIdeaListController;
use App\Http\Controllers\Investor\InvestorFavoruiteController;
use App\Http\Controllers\Investor\IdeaProposalRequestController;
use App\Http\Controllers\Investor\IdeaListController;
use App\Http\Controllers\UserListController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\UserProfileController;
use App\Models\IdeaProposalRequest;

/*;
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->group(function(){
    
    // secure Auth Apis
    Route::post('logout',[UserAuthController::class,'logout']);
    Route::apiResource('createIdeas',CreateIdeaController::class);
    Route::get('/ideasByCreator/{id}',[CreatorIdeaListController::class,'index']);

    Route::get('/user_list/{user_role}',[UserListController::class,'index']);
    Route::apiResource('investorFavourites',InvestorFavoruiteController::class);
    Route::post('/proposal-requests',[IdeaProposalRequestController::class,'store']);

    // Fetch notifications for the creator
    Route::get('/notifications/{creator_id}', [NotificationController::class, 'getNotifications']);
    
    // Mark a notification as read
    Route::post('/notifications/mark-as-read/{id}', [NotificationController::class, 'markAsRead']);
    Route::get('/userGetById/{id}',[UserProfileController::class,'getUserById']);

    Route::get('/investor-requests/{id}',[IdeaProposalRequestController::class,'index']);

    Route::get('/current-idea-list',[IdeaListController::class,'index']);
    
    Route::get('/fetch-read/{id}',[IdeaProposalRequest::class,'fetchReadList']);     

    
    // Return the investor list as JSON response
       

});


// public Auth Apis
Route::post('/register',[UserAuthController::class,'register']);
Route::post('/login',[UserAuthController::class,'login']);
Route::post('/forgot', [UserAuthController::class, 'forgot']);
Route::post('/reset', [UserAuthController::class, 'reset']);


