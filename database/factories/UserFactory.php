<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\User>
 */
class UserFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $investorCount = 1;
        static $creatorCount = 1;
        
        // Determine role and email pattern
        $role = $investorCount + $creatorCount <= 20
            ? ($investorCount <= 10 ? 'investor' : 'creator')
            : 'creator';
            
        if ($role === 'investor') {
            $email = "investor{$investorCount}@example.com";
            $investorCount++;
        } else {
            $email = "creator{$creatorCount}@example.com";
            $creatorCount++;
        }

        return [
            'name' => $this->faker->name(),
            'email' => $email,
            'email_verified_at' => now(),
            'password' => bcrypt('Password1234'), // hashed password
            'remember_token' => Str::random(10),
            'user_role' => $role,
        ];
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverified(): static
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }
}
