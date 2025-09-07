import { serialize } from 'cookie';

export default function handler(req, res) {
  res.setHeader('Set-Cookie', serialize('token', '', {
    httpOnly: true,
    path: '/',
    expires: new Date(0), // expire now
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
  }));

  res.status(200).json({ message: 'Logged out' });
}