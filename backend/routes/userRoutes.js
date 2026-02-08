const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');

router.post('/', async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  const user = new User({ username: req.body.username, password: hashedPassword });
  await user.save();
  res.send(user);
});

router.get('/', async (req, res) => {
  const users = await User.find();
  res.send(users);
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (!user) return res.status(400).send('Invalid username/password');
  
  if (user.token) return res.status(403).send('User is already logged in on another device.');

  const validPass = await bcrypt.compare(req.body.password, user.password);
  if (!validPass) return res.status(400).send('Invalid username/password');

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET);
  user.token = token;
  await user.save();
  res.send({ token });
});

router.post('/logout', auth, async (req, res) => {
  req.user.token = null;
  await req.user.save();
  res.send('Logged out');
});

module.exports = router;