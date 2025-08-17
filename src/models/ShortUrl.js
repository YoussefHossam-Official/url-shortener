import mongoose from 'mongoose';
const schema = new mongoose.Schema({ url: String, code: { type: String, unique: true }, clicks: { type: Number, default: 0 } }, { timestamps: true });
export default mongoose.model('ShortUrl', schema);
