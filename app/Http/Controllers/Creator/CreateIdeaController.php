<?php

namespace App\Http\Controllers\Creator;

use App\Http\Controllers\Controller;
use App\Models\CreateIdea;
use App\Http\Requests\StoreCreateIdeaRequest;
use App\Http\Requests\UpdateCreateIdeaRequest;
use App\Http\Resources\Creator\CreateIdeaResource;
Use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;


class CreateIdeaController extends Controller
{
    protected $path = 'images/idea_post/';
    
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        

        try {
           return  CreateIdeaResource::Collection(
               CreateIdea::orderBy('created_at', 'desc')->get()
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
    public function store(StoreCreateIdeaRequest $request)
    {
        try {
            //code...
            $save_url=''; 
            if($request->image){
                $save_url=$this->saveImage($request->title,$request->image,$this->path);
            }
            
            CreateIdea::insert([
                'idea_title'             => $request->title,
                'description'            => $request->description, // Note: Make sure 'descrption' is the correct key
                'slug_name'              => Str::slug($request->title),
                'price_of_idea'          => floatval($request->price),
                'royalites'              => $request->royalities,
                'file_attachment'        => $save_url,
                'project_compliation_date'=> $request->ideaCompletionDate, // Corrected spelling here
                'creator_id'             => Auth::user()->id,
            ]);

            return response('Idea created successfully.', 200);
            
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
    public function show(CreateIdea $createIdea)
    {
        try {
            //code...
            return new CreateIdeaResource($createIdea);
            
        } catch (\Throwable $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCreateIdeaRequest $request, CreateIdea $createIdea)
    {
        try {
            //code..
            $save_url = '';
     
            // Check if an image is provided in the request
            if (!empty($request->image)) {
                // Delete the existing image if it exists
                if (File::exists(public_path($createIdea->image))) {
                    File::delete(public_path($createIdea->image));
                }
                
                // Save the new image
                
                $save_url = $this->saveImage($request->title, $request->image, $this->path);
            }
            $createIdea->update([
                'idea_title'              => $request->title,
                'description'             => $request->description,
                'idea_category'           => $request->category,   // Note: Make sure 'descrption' is the correct key
                'slug_name'               => Str::slug($request->title),
                'price_of_idea'           => floatval($request->price),
                'royalites'               => $request->royalities,
                'file_attachment'         => $save_url?$save_url:$createIdea->file_attachment,
                'project_completion_date' => $request->ideaCompletionDate, // Corrected spelling here
                'creator_id'              => Auth::user()->id,
            ]);
            

            return response('Idea created successfully.', 200);
            
            
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CreateIdea $createIdea)
    {
        try {
            //code...

            $createIdea->delete();

            return response('Idea created successfully.', 200);
             
            
        } catch (\Exception $e) {
            //throw $th;
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    
        // If the image data is in base64 format
        
        public function saveImage($title, $image, $image_path)
        {
            // If the image data is in base64 format
            if (preg_match('/^data:image\/(\w+);base64,/', $image, $type)) {
                // Decode the base64 encoded text
                $image = substr($image, strpos($image, ',') + 1);
                // Get file extension
                $extension = strtolower($type[1]); // jpg, png, gif
                
                // Check if file is an image
                if (!in_array($extension, ['jpg', 'jpeg', 'gif', 'png'])) {
                    throw new \Exception('Invalid image type');
                }
                
                // Replace spaces with '+' and decode base64 data
                $image = str_replace(' ', '+', $image);
                $decodedImage = base64_decode($image);
                
                if ($decodedImage === false) {
                    throw new \Exception('Base64 decode failed');
                }
        
                // Generate a unique filename
                $name_gen = $title . '_' . time() . '.' . $extension;
        
                // Save the decoded image data to the specified directory
                $saved = file_put_contents($image_path . $name_gen, $decodedImage);
        
                if ($saved === false) {
                    throw new \Exception('Failed to save image');
                }
                
                // Return the path to the saved image
                return $image_path . $name_gen;
            } else {
                // If the image data is not in base64 format, assume it's a file object
                $extension = $image->getClientOriginalExtension();
                $name_gen = $title . '_' . time() . '.' . $extension;
        
                // Save the uploaded image to the specified directory
                $saved = $image->move($image_path, $name_gen);
        
                if (!$saved) {
                    throw new \Exception('Failed to save image');
                }
                
                // Return the path to the saved image
                return $image_path . $name_gen;
            }
        }
            
        
}
