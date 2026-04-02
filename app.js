const db = require('./Util/db');
const path = require('path');
const postRouter = require('./Route/postRouter');
const commentRouter = require('./Route/commentRouter');
const Post = require('./Model/postSchema');
const Comment = require('./Model/commentSchema');
const cors = require('cors');
const express = require('express');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname,"public")));

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'View','index.html'));
})
app.use('/posts',postRouter);
app.use('/comments',commentRouter);

// association
Post.hasOne(Comment,{foreignKey:'postId'});
Comment.belongsTo(Post,{foreignKey:'postId'});


db.sync().then(()=>{
    app.listen(3000,()=>{
        console.log('Connected to server 3000');
    });
});