import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const content = await sql`
      SELECT lc.*, u.name as author_name 
      FROM library_content lc
      LEFT JOIN auth_users u ON lc.author_id = u.id
      ORDER BY lc.created_at DESC
    `;
    
    return Response.json(content);
  } catch (error) {
    console.error('Error fetching library content:', error);
    return Response.json({ error: 'Failed to fetch library content' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, content_type, description, content, file_url, tags, author_id } = await request.json();

    if (!title || !content_type) {
      return Response.json({ error: 'Title and content type are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO library_content (title, content_type, description, content, file_url, tags, author_id)
      VALUES (${title}, ${content_type}, ${description || ''}, ${content || ''}, ${file_url || ''}, ${tags || []}, ${author_id || null})
      RETURNING id, title, content_type, description, content, file_url, tags, created_at
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating library content:', error);
    return Response.json({ error: 'Failed to create library content' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id, title, content_type, description, content, file_url, tags } = await request.json();

    if (!id || !title || !content_type) {
      return Response.json({ error: 'ID, title and content type are required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE library_content 
      SET title = ${title}, content_type = ${content_type}, description = ${description || ''}, 
          content = ${content || ''}, file_url = ${file_url || ''}, tags = ${tags || []}, 
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING id, title, content_type, description, content, file_url, tags, updated_at
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Library content not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating library content:', error);
    return Response.json({ error: 'Failed to update library content' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json({ error: 'Library content ID is required' }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM library_content WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Library content not found' }, { status: 404 });
    }

    return Response.json({ message: 'Library content deleted successfully' });
  } catch (error) {
    console.error('Error deleting library content:', error);
    return Response.json({ error: 'Failed to delete library content' }, { status: 500 });
  }
}