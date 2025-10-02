import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const courses = await sql`
      SELECT id, title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url, created_at, updated_at
      FROM courses 
      ORDER BY created_at DESC
    `;
    
    return Response.json(courses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    return Response.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url } = await request.json();

    if (!title || !instructor) {
      return Response.json({ error: 'Title and instructor are required' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO courses (title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url)
      VALUES (${title}, ${description || ''}, ${instructor}, ${duration || 0}, ${difficulty || 'Beginner'}, ${price || 0}, ${rating || 0}, ${thumbnail_url || ''}, ${course_url || ''})
      RETURNING id, title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url, created_at
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating course:', error);
    return Response.json({ error: 'Failed to create course' }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { id, title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url } = await request.json();

    if (!id || !title || !instructor) {
      return Response.json({ error: 'ID, title and instructor are required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE courses 
      SET title = ${title}, description = ${description || ''}, instructor = ${instructor}, 
          duration = ${duration || 0}, difficulty = ${difficulty || 'Beginner'}, 
          price = ${price || 0}, rating = ${rating || 0}, 
          thumbnail_url = ${thumbnail_url || ''}, course_url = ${course_url || ''}, 
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING id, title, description, instructor, duration, difficulty, price, rating, thumbnail_url, course_url, updated_at
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Course not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating course:', error);
    return Response.json({ error: 'Failed to update course' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return Response.json({ error: 'Course ID is required' }, { status: 400 });
    }

    const result = await sql`
      DELETE FROM courses WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Course not found' }, { status: 404 });
    }

    return Response.json({ message: 'Course deleted successfully' });
  } catch (error) {
    console.error('Error deleting course:', error);
    return Response.json({ error: 'Failed to delete course' }, { status: 500 });
  }
}