import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const challenges = await sql`
      SELECT id, title, description, category, difficulty, points, hints, created_at
      FROM ctf_challenges 
      ORDER BY difficulty, points ASC
    `;
    
    return Response.json(challenges);
  } catch (error) {
    console.error('Error fetching CTF challenges:', error);
    return Response.json({ error: 'Failed to fetch challenges' }, { status: 500 });
  }
}