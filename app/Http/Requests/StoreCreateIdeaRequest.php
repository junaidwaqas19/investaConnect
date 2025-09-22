<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Carbon\Carbon;

class StoreCreateIdeaRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => 'required|string|unique:create_ideas,idea_title',
            'description' => 'required',
            'price' => 'required',
            'royalities' => 'required',
            'category' => 'required',
            'ideaCompletionDate' => 'required',
            
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Please provide a title for your idea.',
            'title.string' => 'The title must be a string.',
            'title.unique' => 'This title has already been used for another idea.',
            'description.required' => 'Please provide a description for your idea.',
            'price.required' => 'Please specify the price of your idea.',
            'royalities.required' => 'Please specify the royalties for your idea.',
            'myFiles.required' => 'Please upload your idea files.',
            'category.required' => 'Please select a category for your idea.',
            'ideaCompletionDate.required' => 'Please specify the idea completion date.',
            
        ];
    }
}
