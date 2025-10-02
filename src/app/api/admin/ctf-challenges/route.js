import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const challenges = await sql`
      SELECT id, title, description, category, difficulty, points, flag, hints, created_at, updated_at
      FROM ctf_challenges 
      ORDER BY created_at DESC
    `;
    
    return Response.json(challenges);
  } catch (error) {
    console.error('Error fetching CTF challenges:', error);
    return Response.json({ error: 'Failed to fetch challenges' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, description, category, difficulty, points, flag, hints } = body;

    if (!title || !description || !category || !difficulty || !points || !flag) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO ctf_challenges (title, description, category, difficulty, points, flag, hints)
      VALUES (${title}, ${description}, ${category}, ${difficulty}, ${points}, ${flag}, ${hints || []})
      RETURNING id, title, description, category, difficulty, points, flag, hints, created_at, updated_at
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating CTF challenge:', error);
    return Response.json({ error: 'Failed to create challenge' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, title, description, category, difficulty, points, flag, hints } = body;

    if (!id || !title || !description || !category || !difficulty || !points || !flag) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await sql`
      UPDATE ctf_challenges 
      SET title = ${title}, description = ${description}, category = ${category}, 
          difficulty = ${difficulty}, points = ${points}, flag = ${flag}, 
          hints = ${hints || []}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING id, title, description, category, difficulty, points, flag, hints, created_at, updated_at
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Challenge not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating CTF challenge:', error);
    return Response.json({ error: 'Failed to update challenge' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json({ error: 'Challenge ID is required' }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM ctf_challenges WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Challenge not found' }, { status: 404 });
    }

    return Response.json({ message: 'Challenge deleted successfully' });
  } catch (error) {
    console.error('Error deleting CTF challenge:', error);
    return Response.json({ error: 'Failed to delete challenge' }, { status: 500 });
  }
}