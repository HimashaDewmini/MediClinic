// controllers/chatController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all conversations for a user
exports.getConversations = async (req, res) => {
  try {
    const { userId } = req.params;

    // Get conversations where user is a participant
    const conversations = await prisma.conversationParticipant.findMany({
      where: { userId },
      include: {
        conversation: {
          include: {
            participants: {
              include: { user: true }
            },
            messages: {
              orderBy: { createdAt: 'desc' },
              take: 1
            }
          }
        }
      },
      orderBy: {
        conversation: {
          messages: {
            _count: 'desc'
          }
        }
      }
    });

    const result = conversations.map(cp => {
      const conv = cp.conversation;
      const lastMessage = conv.messages[0];
      const otherParticipants = conv.participants
        .filter(p => p.userId !== userId)
        .map(p => ({ id: p.user.id, name: p.user.name, avatar: p.user.imageUrl }));

      return {
        id: conv.id,
        lastMessage: lastMessage ? lastMessage.content : '',
        lastMessageTime: lastMessage ? lastMessage.createdAt : conv.createdAt,
        participants: otherParticipants
      };
    });

    res.json({ success: true, conversations: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get messages for a conversation
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const messages = await prisma.message.findMany({
      where: { conversationId },
      include: { sender: true },
      orderBy: { createdAt: 'asc' }
    });

    res.json({ success: true, messages });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Send a message
exports.sendMessage = async (req, res) => {
  try {
    const { conversationId, senderId, content, isAudio, duration } = req.body;

    if (!conversationId || !senderId || !content) {
      return res.status(400).json({ success: false, message: 'conversationId, senderId and content are required' });
    }

    const message = await prisma.message.create({
      data: {
        conversationId,
        senderId,
        content,
        isAudio: isAudio || false,
        duration: duration || null
      },
      include: { sender: true }
    });

    res.json({ success: true, message });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
