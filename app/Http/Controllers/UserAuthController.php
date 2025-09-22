<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use App\Models\PasswordResetToken;
use Illuminate\Support\Facades\Config;
use App\Mail\PasswordResetMail;
use App\Mail\PasswordResetConfirmMail;
use Illuminate\Support\Facades\Mail;



class UserAuthController extends Controller
{
    // signup
    public function register(Request $request){
        $registerUserData = $request->validate([
            'name'=>'required|string',
            'email'=>'required|string|email|unique:users',
            'password'=>'required|min:8',
            'user_role'=> 'required'
        ]);
        $user = User::create([
            'name' => $registerUserData['name'],
            'email' => $registerUserData['email'],
            'password' => Hash::make($registerUserData['password']),
            'user_role' => $registerUserData['user_role'],
        ]);
        return response()->json([
            'message' => 'User Created ',
        ]);
    }

    // login
    public function login(Request $request){
        $loginUserData = $request->validate([
            'email'=>'required|string|email',
            'password'=>'required|min:8'
        ]);
        $user = User::where('email',$loginUserData['email'])->first();
        if(!$user || !Hash::check($loginUserData['password'],$user->password)){
            return response()->json([
                'message' => 'Invalid Credentials'
            ],401);
        }
        $token = $user->createToken($user->name.'-AuthToken')->plainTextToken;
        return response()->json([
            'access_token' => $token,
            'user' => $user,
        ]);
    }

    // logout
    public function logout(){
        auth()->user()->tokens()->delete();
    
        return response()->json([
          "message"=>"logged out"
        ]);
    }

    public function forgot(Request $request)
    {

       
        $forgotUserData = $request->validate([
            'email'=>'required|string|email',
        ]);
        $user = ($query = User::query());

        $user = $user->where($query->qualifyColumn('email'), $forgotUserData['email'])->first();

        if (!$user || !$user->email){
            return response()->json(['message'=> 'Provided Email address is incorrect'], 401);
        }

        $resetPasswordToken = str_pad(random_int(1,9999), 4 , '0', STR_PAD_LEFT);

        // $EncyptedResetPasswordToken = Crypt::encryptString($resetPasswordToken);

        if(!$userPassReset = PasswordResetToken::where('email', $user->email)->first()){
                PasswordResetToken::create([ 'email'=> $user->email, 'token'=> $resetPasswordToken, ]);
        }else{
                PasswordResetToken::where('email', $user->email)->delete();
                PasswordResetToken::create([ 'email'=> $user->email, 'token'=> $resetPasswordToken, ]);
        }

        $content = [
            'subject' => 'Password Reset',
            'name' =>  $user->name,
            'token'=> $resetPasswordToken
        ];

        Mail::to($user->email)->send(new PasswordResetMail($content));

        return response()->json(['message'=> 'Password token has been sent to your Email Address'], 200);
    }
    

    public function reset(Request $request)
    {   
            $resetUserData = $request->validate([
                'token'=>'required',
                'password'=>'required',
            ]);
            // $attributes = $request->validated();
            try {
                // Attempt to decrypt the data
                // $decryptedToken = Crypt::decryptString($request->token);
                $userPassReset = PasswordResetToken::where('token', $resetUserData['token'])->first();
                if(!$userPassReset){
                    return response()->json(['message'=> 'The provided token has expired. Please generate a new token and try again.'], 401);
                }
                $user = User::where('email', $userPassReset->email)->first();
                if(!$user){
                    return response()->json(['message'=> 'No User Found!'], 401);
                }
                $resetRequest = PasswordResetToken::where('email', $user->email)->first();
                $user->fill([ 'password' => Hash::make($resetUserData['password']), ]);
                $user->save();

                $user->tokens()->delete();
                PasswordResetToken::where('token', $resetUserData['token'])->delete();

                $content = [
                    'subject' => 'Password Reset',
                    'name' =>  $user->name,
                ];

                Mail::to($user->email)->send(new PasswordResetConfirmMail($content));

                return response()->json(['message'=> 'Password has been updated.'], 200);

            } catch (DecryptException $e) {
                return response()->json(['message'=> 'The provided token has expired. Please generate a new token and try again.'], 401);
            }
        
    }

}
