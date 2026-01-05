const Post = require('../model/post_model');

exports.createPost = async (req, res) => {
    try {
        const user_id = req.user.id;
        const { content } = req.body;

        if (!content || content.trim() === "") {
            return res.status(400).json({
                message: "กรุณาใส่เนื้อหาโพสต์ด้วยจ้า"
            });
        }

        await Post.createpost(user_id, content);

        res.json({ message: "สร้างโพสต์สำเร็จแล้วจ้า" });

    } catch (e) {
        res.status(500).json({
            message: "สร้างโพสต์ไม่สำเร็จจ้า",
            err: e.message
        });
    }
};


exports.getMyPosts = async (req, res) => {
    try {
        const user_id = req.user.id;
        const posts = await Post.getMypost(user_id);
        res.json(posts);
    } catch (e) {
        res.status(500).json({
            message: "ดึงโพสต์ไม่สำเร็จจ้า",
            err: e.message
        });
    }
};


exports.getAllPosts = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                message: "เฉพาะ admin เท่านั้น"
            });
        }

        const posts = await Post.getAllPosts();
        res.json(posts);

    } catch (e) {
        res.status(500).json({
            message: "ดึงโพสต์ทั้งหมดไม่สำเร็จจ้า",
            err: e.message
        });
    }
};

exports.deletePost = async (req, res) => {
    try {
        const post_id = req.params.id;
        const { id: user_id, role } = req.user;

        const post = await Post.getPostById(post_id);
        if (!post) {
            return res.status(404).json({
                message: "ไม่พบโพสต์"
            });
        }


        if (role !== 'admin' && post.user_id !== user_id) {
            return res.status(403).json({
                message: "ไม่มีสิทธิ์ลบโพสต์นี้"
            });
        }

        await Post.deletepost(post_id);

        res.json({ message: "ลบโพสต์สำเร็จแล้วจ้า" });

    } catch (e) {
        res.status(500).json({
            message: "ลบโพสต์ไม่สำเร็จจ้า",
            err: e.message
        });
    }
};
