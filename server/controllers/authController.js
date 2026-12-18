import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const makeToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export async function register(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return res.status(409).json({ message: 'An account with this email already exists.' });
    // Public registration always creates a regular user. Admin roles must be assigned securely by an existing administrator.
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password });
    return res.status(201).json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { return res.status(500).json({ message: 'Could not create account.', error: error.message }); }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
    return res.json({ token: makeToken(user._id), user: publicUser(user) });
  } catch (error) { return res.status(500).json({ message: 'Could not log in.', error: error.message }); }
}

export async function getMe(req, res) { res.json({ user: publicUser(req.user) }); }
