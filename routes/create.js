var express = require('express');
var router = express.Router();
var prisma = require('../prisma/client');

// フォームの入力を確認し、投稿日をDate型に変換して保存する。
router.post('/', async function (req, res, next) {
    try {
        var title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
        var date = typeof req.body.date === 'string' ? req.body.date : '';
        var content = typeof req.body.content === 'string' ? req.body.content.trim() : '';
        var postedAt = new Date(date + 'T00:00:00.000Z');
        var validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) &&
            !isNaN(postedAt.getTime()) && postedAt.toISOString().slice(0, 10) === date;

        if (!title || !content || !validDate) {
            var blogs = await prisma.blog.findMany({ orderBy: { date: 'desc' } });
            return res.status(400).render('index', {
                blogs: blogs,
                error: 'タイトル、投稿日、内容を正しく入力してください。'
            });
        }

        await prisma.blog.create({
            data: { title: title, date: postedAt, content: content }
        });
        res.redirect('/');
    } catch (error) {
        next(error);
    }
});

module.exports = router;
