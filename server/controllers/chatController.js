import Chat from '../models/Chat.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const getChats = asyncHandler(async (req, res) => {
  const chats = await Chat.find({ participants: req.user._id })
    .populate('participants', 'name avatar role')
    .populate('productId', 'title cropName')
    .sort({ updatedAt: -1 });
  sendResponse(res, 200, 'Chats fetched successfully', chats);
});

export const sendMessage = asyncHandler(async (req, res) => {
  const chat = await Chat.findOneAndUpdate(
    { _id: req.params.id, participants: req.user._id },
    { $push: { messages: { senderId: req.user._id, body: req.body.body } } },
    { new: true },
  );
  if (!chat) {
    res.status(404);
    throw new Error('Chat not found');
  }
  req.app.get('io')?.to(String(chat._id)).emit('message:new', chat);
  sendResponse(res, 200, 'Message sent', chat);
});
