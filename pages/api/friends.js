import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const username = req.headers['x-user'];
  if (!username) return res.status(401).json({ error: 'Missing x-user header (demo auth)' });
  let user = await prisma.user.findUnique({ where: { username } });
  if (!user) user = await prisma.user.create({ data: { username } });

  if (req.method === 'GET') {
    const friends = await prisma.friend.findMany({ where: { userId: user.id } });
    const friendUsers = await prisma.user.findMany({ where: { id: { in: friends.map(f => f.friendId) } } });
    return res.json(friendUsers.map(u => ({ id: u.id, username: u.username })));
  }

  if (req.method === 'POST') {
    const { action } = req.query;
    if (action === 'request') {
      const { target } = req.body;
      if (!target) return res.status(400).json({ error: 'target required' });
      // demo: auto-create target user
      let targetUser = await prisma.user.findUnique({ where: { username: target } });
      if (!targetUser) targetUser = await prisma.user.create({ data: { username: target } });
      return res.json({ success: true });
    }
    if (action === 'accept') {
      const { from } = req.body;
      if (!from) return res.status(400).json({ error: 'from required' });
      const fromUser = await prisma.user.findUnique({ where: { username: from } });
      if (!fromUser) return res.status(404).json({ error: 'User not found' });
      await prisma.friend.create({ data: { userId: user.id, friendId: fromUser.id } });
      await prisma.friend.create({ data: { userId: fromUser.id, friendId: user.id } });
      return res.json({ success: true });
    }
  }

  return res.status(405).end();
}
