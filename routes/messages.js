var express = require('express');
var multer = require('multer');
var path = require('path');
var router = express.Router();
let messageController = require('../controllers/messages');
let { CheckLogin } = require('../utils/authHandler');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
  }
});
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/') || file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only image/video/pdf allowed'), false);
    }
  }
});

router.get('/:userId', CheckLogin, async function(req, res, next) {
  try {
    let currentId = req.user._id;
    let otherId = req.params.userId;
    let messages = await messageController.getMessagesBetweenUsers(currentId, otherId);
    res.send(messages);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.post('/', CheckLogin, upload.single('file'), async function(req, res, next) {
  try {
    let currentId = req.user._id;
    let to = req.body.to;
    
    let messageContent = {
      type: 'text',
      text: req.body.text || ''
    };
    
    if (req.file) {
      messageContent.type = 'file';
      messageContent.text = req.file.originalname;
      messageContent.fileUrl = '/uploads/' + req.file.filename;
    }
    
    let message = await messageController.sendMessage(currentId, to, messageContent);
    res.send(message);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

router.get('/', CheckLogin, async function(req, res, next) {
  try {
    let currentId = req.user._id;
    let conversations = await messageController.getLastMessagesPerUser(currentId);
    res.send(conversations);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
