import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function handler(req, res) {
  const username = req.headers['x-user'];
  if (!username) return res.status(401).json({ error: 'Missing x-user header (demo auth)' });
  let user = await prisma.user.findUnique({ where: { username } });
  if (!user) user = await prisma.user.create({ data: { username } });

  if (req.method === 'GET') {
    const { movieId } = req.query;
    if (!movieId) return res.status(400).json({ error: 'movieId required' });
    const notes = await prisma.note.findMany({ where: { movieId: String(movieId) }, include: { author: true }, orderBy: { createdAt: 'desc' } });
    return res.json(notes.map(n => ({ id: n.id, movieId: n.movieId, author: n.author.username, text: n.text, createdAt: n.createdAt })));
  }

  if (req.method === 'POST') {
    const { movieId, text } = req.body;
    if (!movieId || !text) return res.status(400).json({ error: 'movieId and text required' });
    const note = await prisma.note.create({ data: { movieId, text, authorId: user.id } });
    return res.json({ success: true, note });
  }

  return res.status(405).end();
}
