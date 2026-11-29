<?php

namespace App\Policies;

use App\Models\JobApplication;
use App\Models\User;

class JobApplicationPolicy
{
    public function own(User $user, JobApplication $application): bool
    {
        return $user->id === $application->user_id;
    }
}