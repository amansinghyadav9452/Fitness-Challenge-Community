const getPosts = (req, res) => {

    res.status(200).json({

        success: true,

        posts: [

            {
                id: 1,
                user: "Aman",
                content: "Completed Push-Up Challenge 💪",
                likes: 45
            },

            {
                id: 2,
                user: "Rahul",
                content: "Ran 10 KM Today 🏃",
                likes: 31
            }

        ]

    });

};

const createPost = (req, res) => {

    const { content } = req.body;

    if (!content) {

        return res.status(400).json({

            success: false,
            message: "Post content is required"

        });

    }

    res.status(201).json({

        success: true,
        message: "Post Created Successfully",
        post: {
            content
        }

    });

};

const deletePost = (req, res) => {

    const { id } = req.params;

    res.status(200).json({

        success: true,
        message: `Post ${id} Deleted Successfully`

    });

};

module.exports = {

    getPosts,
    createPost,
    deletePost

};