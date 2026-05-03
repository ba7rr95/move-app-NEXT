import dbConnect from '../../../lib/dbConnect';
import { publicUser, signToken, verifyPassword } from '../../../lib/auth';
import User from '../../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ message: `Method ${req.method} not allowed.` });
  }

  try {
    await dbConnect();
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.trim().toLowerCase() }).select('+passwordHash');

    if (!user || !verifyPassword(password || '', user.passwordHash)) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.status(200).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Server error.' });
  }
}
