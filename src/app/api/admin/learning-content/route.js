import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const content = await sql`
      SELECT lc.*, u.name as author_name 
      FROM learning_content lc
      LEFT JOIN auth_users u ON lc.author_id = u.id
      ORDER BY lc.created_at DESC
    `;
    
    return Response.json(content);
  } catch (error) {
    console.error('Error fetching learning content:', error);
    return Response.json({ error: 'Failed to fetch learning content' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, description, video_url, content_type, category, duration, difficulty, author_id } = await request.json();

    if (!title || !content_type) {
      return Response.json({ error: 'Title and content type are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO learning_content (title, description, video_url, content_type, category, duration, difficulty, author_id)
      VALUES (${title}, ${description || ''}, ${video_url || ''}, ${content_type}, ${category || ''}, ${duration || 0}, ${difficulty || 'Beginner'}, ${author_id || null})
      RETURNING id, title, description, video_url, content_type, category, duration, difficulty, created_at
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating learning content:', error);
    return Response.json({ error: 'Failed to create learning content' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id, title, description, video_url, content_type, category, duration, difficulty } = await request.json();

    if (!id || !title || !content_type) {
      return Response.json({ error: 'ID, title and content type are required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE learning_content 
      SET title = ${title}, description = ${description || ''}, video_url = ${video_url || ''}, 
          content_type = ${content_type}, category = ${category || ''}, 
          duration = ${duration || 0}, difficulty = ${difficulty || 'Beginner'}, 
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING id, title, description, video_url, content_type, category, duration, difficulty, updated_at
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Learning content not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating learning content:', error);
    return Response.json({ error: 'Failed to update learning content' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json({ error: 'Learning content ID is required' }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM learning_content WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Learning content not found' }, { status: 404 });
    }

    return Response.json({ message: 'Learning content deleted successfully' });
  } catch (error) {
    console.error('Error deleting learning content:', error);
    return Response.json({ error: 'Failed to delete learning content' }, { status: 500 });
  }
}