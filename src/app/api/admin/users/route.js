import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const users = await sql`
      SELECT 
        u.id, 
        u.email, 
        u.name, 
        u."emailVerified",
        p.username,
        p.total_points,
        u.created_at
      FROM auth_users u
      LEFT JOIN user_profiles p ON u.id = p.user_id
      ORDER BY u.created_at DESC
    `;
    
    return Response.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return Response.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}