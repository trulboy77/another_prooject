import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const articles = await sql`
      SELECT a.*, u.name as author_name 
      FROM articles a
      LEFT JOIN auth_users u ON a.author_id = u.id
      ORDER BY a.created_at DESC
    `;
    
    return Response.json(articles);
  } catch (error) {
    console.error('Error fetching articles:', error);
    return Response.json({ error: 'Failed to fetch articles' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, content, excerpt, category, tags, featured_image, published, author_id } = await request.json();

    if (!title || !content) {
      return Response.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO articles (title, content, excerpt, category, tags, featured_image, published, author_id)
      VALUES (${title}, ${content}, ${excerpt || ''}, ${category || ''}, ${tags || []}, ${featured_image || ''}, ${published || false}, ${author_id || null})
      RETURNING id, title, content, excerpt, category, tags, featured_image, published, created_at
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating article:', error);
    return Response.json({ error: 'Failed to create article' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id, title, content, excerpt, category, tags, featured_image, published } = await request.json();

    if (!id || !title || !content) {
      return Response.json({ error: 'ID, title and content are required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE articles 
      SET title = ${title}, content = ${content}, excerpt = ${excerpt || ''}, 
          category = ${category || ''}, tags = ${tags || []}, 
          featured_image = ${featured_image || ''}, published = ${published || false}, 
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING id, title, content, excerpt, category, tags, featured_image, published, updated_at
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Article not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating article:', error);
    return Response.json({ error: 'Failed to update article' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json({ error: 'Article ID is required' }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM articles WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Article not found' }, { status: 404 });
    }

    return Response.json({ message: 'Article deleted successfully' });
  } catch (error) {
    console.error('Error deleting article:', error);
    return Response.json({ error: 'Failed to delete article' }, { status: 500 });
  }
}