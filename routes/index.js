var express = require('express');
var router = express.Router();
var prisma = require('../prisma/client');

// 投稿を新しい順に取得して、メインページに表示する。
router.get('/', async function(req, res, next) {
  try {
    var blogs = await prisma.blog.findMany({ orderBy: { date: 'desc' } });
    res.render('index', { blogs: blogs, error: null });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
