var express = require('express');
var router = express.Router();
var prisma = require('../prisma/client');

// タイトルか内容にキーワードを含む投稿を検索する。
router.post('/', async function (req, res, next) {
    try {
        var keyword = typeof req.body.keyword === 'string' ? req.body.keyword.trim() : '';
        if (!keyword) {
            return res.status(400).render('search', {
                keyword: keyword,
                blogs: [],
                error: '検索キーワードを入力してください。'
            });
        }

        var blogs = await prisma.blog.findMany({
            where: {
                OR: [
                    { title: { contains: keyword } },
                    { content: { contains: keyword } }
                ]
            },
            orderBy: { date: 'desc' }
        });
        res.render('search', { keyword: keyword, blogs: blogs, error: null });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
