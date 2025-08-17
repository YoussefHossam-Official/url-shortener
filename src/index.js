import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import ShortUrl from './models/ShortUrl.js';
dotenv.config();
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(()=>console.log('DB connected'));
app.post('/shorten', async (req,res)=>{
  const { url, custom } = req.body;
  const code = custom || require('shortid').generate();
  const exists = await ShortUrl.findOne({ code });
  if (exists) return res.status(409).json({ message: 'Code exists' });
  const s = await ShortUrl.create({ url, code });
  res.json({ short: `${req.protocol}://${req.get('host')}/${s.code}` });
});
app.get('/:code', async (req,res)=>{
  const s = await ShortUrl.findOneAndUpdate({ code: req.params.code }, { $inc: { clicks: 1 } });
  if (!s) return res.status(404).send('Not found');
  res.redirect(s.url);
});
app.listen(process.env.PORT||5002, ()=>console.log('URL Shortener running'));
