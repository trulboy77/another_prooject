import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    // Get total users count
    const totalUsersResult = await sql`SELECT COUNT(*) as count FROM auth_users`;
    const totalUsers = parseInt(totalUsersResult[0].count);

    // Get online users (active in last 5 minutes)
    const onlineUsersResult = await sql`
      SELECT COUNT(*) as count 
      FROM user_activity 
      WHERE last_seen > NOW() - INTERVAL '5 minutes' AND is_online = true
    `;
    const onlineUsers = parseInt(onlineUsersResult[0].count);

    // Get users active in last hour
    const recentUsersResult = await sql`
      SELECT COUNT(*) as count 
      FROM user_activity 
      WHERE last_seen > NOW() - INTERVAL '1 hour'
    `;
    const recentUsers = parseInt(recentUsersResult[0].count);

    return Response.json({
      totalUsers,
      onlineUsers,
      recentUsers
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return Response.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}