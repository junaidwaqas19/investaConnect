<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;
use App\Models\User;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\CreateIdea>
 */
class CreateIdeaFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Titles for creator ideas
        $titles = [
            'Another Half Ape', 'Pixel Sand Box', 'Invisible NFT Land', 'Genesis Meta Boom',
            // Add more titles as needed
        ];

        // Idea categories
        $categories = ['technology', 'e-commerce', 'health-care', 'finance', 'real-state', 'art-and-design'];

        // Select a random creator user
        $creator = User::where('user_role', 'creator')->inRandomOrder()->first();

        // File attachments
        $dummyImages = [
            'images/idea_post/current-01.jpg', 'images/idea_post/current-02.jpg', 'images/idea_post/current-03.jpg', 'images/idea_post/current-04.jpg',
            'images/idea_post/discover-01.jpg', 'images/idea_post/discover-02.jpg', 'images/idea_post/discover-03.jpg', 'images/idea_post/discover-04.jpg',
            'images/idea_post/discover-05.jpg', 'images/idea_post/discover-06.jpg', 'images/idea_post/featured-01.jpg', 'images/idea_post/featured-02.jpg',
        ];

        return [
            'idea_title' => $this->faker->randomElement($titles),
            'slug_name' => Str::slug($this->faker->randomElement($titles)),
            'description' => $this->faker->sentence(20),
            'idea_category' => $this->faker->randomElement($categories),
            'price_of_idea' => $this->faker->randomFloat(2, 1000, 100000), // Ensure decimal format with 2 decimal places
            'royalites' => $this->faker->numberBetween(1, 25),
            'file_attachment' => $this->faker->randomElement($dummyImages),
            'project_compliation_date' => $this->faker->dateTimeBetween('now', '+1 year'),
            'creator_id' => $creator->id,
        ];
    }
}
