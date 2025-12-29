const mongoose = require('mongoose');

// User Schema
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
//Item Scehma
const itemSchema = new mongoose.Schema({
  name : { type: String, required: true , trim:true},
  quantity : { type: Number, required: true , min:1},
  userId : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isPurchased : { type: Boolean, default: false }
})

const User = mongoose.model('User', userSchema);
const Item = mongoose.model('Item', itemSchema);

module.exports = { User, Item };