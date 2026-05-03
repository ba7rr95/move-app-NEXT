import { getAuthUser, publicUser } from '../../../lib/auth';

export default async function handler(req, res) {
  const user = await getAuthUser(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized.' });
  return res.status(200).json({ user: publicUser(user) });
}
