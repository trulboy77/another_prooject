import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return Response.json({ error: 'Authentication required' }, { status: 401 });
    }

    const body = await request.json();
    const { challengeId, flag } = body;

    if (!challengeId || !flag) {
      return Response.json({ error: 'Challenge ID and flag are required' }, { status: 400 });
    }

    // Get the challenge and check the flag
    const challenge = await sql`
      SELECT id, flag, points FROM ctf_challenges WHERE id = ${challengeId}
    `;

    if (challenge.length === 0) {
      return Response.json({ error: 'Challenge not found' }, { status: 404 });
    }

    const isCorrect = challenge[0].flag === flag.trim();
    const pointsEarned = isCorrect ? challenge[0].points : 0;

    // Check if user already submitted this challenge
    const existingSubmission = await sql`
      SELECT id, is_correct FROM ctf_submissions 
      WHERE user_id = ${session.user.id} AND challenge_id = ${challengeId}
    `;

    if (existingSubmission.length > 0) {
      if (existingSubmission[0].is_correct) {
        return Response.json({ 
          error: 'You have already solved this challenge',
          isCorrect: true,
          pointsEarned: 0
        }, { status: 400 });
      } else {
        // Update existing submission
        await sql`
          UPDATE ctf_submissions 
          SET submitted_flag = ${flag}, is_correct = ${isCorrect}, 
              points_earned = ${pointsEarned}, submitted_at = CURRENT_TIMESTAMP
          WHERE user_id = ${session.user.id} AND challenge_id = ${challengeId}
        `;
      }
    } else {
      // Create new submission
      await sql`
        INSERT INTO ctf_submissions (user_id, challenge_id, submitted_flag, is_correct, points_earned)
        VALUES (${session.user.id}, ${challengeId}, ${flag}, ${isCorrect}, ${pointsEarned})
      `;
    }

    // Update user's total points if correct
    if (isCorrect && existingSubmission.length === 0) {
      await sql`
        UPDATE user_profiles 
        SET total_points = total_points + ${pointsEarned}
        WHERE user_id = ${session.user.id}
      `;
    }

    return Response.json({
      isCorrect,
      pointsEarned,
      message: isCorrect ? 'Congratulations! Flag is correct!' : 'Incorrect flag. Try again!'
    });

  } catch (error) {
    console.error('Error submitting CTF flag:', error);
    return Response.json({ error: 'Failed to submit flag' }, { status: 500 });
  }
}