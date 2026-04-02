const Post = require('../Model/postSchema');
const Comment = require('../Model/commentSchema');

const postPhoto = async(req, res)=>{

    try{

        const {photoLink,description} = req.body;
    
        const post = await Post.create({photoLink:photoLink,description:description});
    
        res.status(201).json(post);
    }
    catch (err) {
            
        console.error('Error:', err.message); 

        res.status(500).json({ error: err.message });
  }
}

const getPhoto = async(req,res)=>{
    try{

        const post  = await Post.findAll();
    
        res.status(200).json(post);
    }
    catch (err) {
        console.error('Error:', err.message); 

        res.status(500).json({ error: err.message });
  }
}

const postComment = async(req,res)=>{

    try{

        const {comment,postId} = req.body;
        const getComment = await Comment.create({comment,postId});
        res.status(201).json(getComment);
    }
    catch (err) {
        console.error('Error:', err.message);
        res.status(500).json({ error: err.message });
    }

}
const getComment = async(req,res)=>{

    try{

        const post  = await Post.findAll({
            include:[Comment]
        });
    
        res.status(200).json(post);
    }
    catch (err) {
        console.error('Error:', err.message); 
        res.status(500).json({ error: err.message });
    }
}

module.exports = { postPhoto, getPhoto, postComment, getComment };