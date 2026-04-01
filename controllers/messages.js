const messageModel = require('../schemas/messages');
const userModel = require('../schemas/users');

module.exports = {
  getMessagesBetweenUsers: async function(currentId, otherId) {
    const messages = await messageModel
      .find({
        $or: [
          { from: currentId, to: otherId },
          { from: otherId, to: currentId }
        ]
      })
      .sort({ createdAt: -1 })
      .populate('from', 'username avatarUrl')
      .populate('to', 'username avatarUrl')
      .lean();
    return messages.reverse(); // oldest first
  },

  sendMessage: async function(currentId, toId, messageContent) {
    const message = new messageModel({
      from: currentId,
      to: toId,
      messageContent: messageContent
    });
    await message.save();
    return await messageModel
      .findById(message._id)
      .populate('from', 'username avatarUrl')
      .populate('to', 'username avatarUrl');
  },

  getLastMessagesPerUser: async function(currentId) {
    const pipeline = [
      {
        $match: {
          $or: [
            { from: currentId },
            { to: currentId }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: {
            userId: { $cond: [{ $eq: ['$from', currentId] }, '$to', '$from'] },
            user: { $cond: [{ $eq: ['$from', currentId] }, { $arrayElemAt: ['$to', 0] }, { $arrayElemAt: ['$from', 0] }] }
          },
          lastMessage: { $first: '$$ROOT' }
        }
      },
      {
        $replaceRoot: { newRoot: '$lastMessage' }
      },
      {
        $lookup: {
          from: 'users',
          localField: 'from',
          foreignField: '_id',
          as: 'from'
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: 'to',
          foreignField: '_id',
          as: 'to'
        }
      },
      {
        $addFields: {
          from: { $arrayElemAt: ['$from', 0] },
          to: { $arrayElemAt: ['$to', 0] }
        }
      },
      {
        $project: {
          from: { username: 1, avatarUrl: 1 },
          to: { username: 1, avatarUrl: 1 },
          messageContent: 1,
          createdAt: 1
        }
      }
    ];

    const results = await messageModel.aggregate(pipeline);
    return results;
  }
};
