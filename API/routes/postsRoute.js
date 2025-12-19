const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { authenticaticateJWT } = require('./authValidator');
const { route } = require('./auth');

function readJsonDate(fileName){
    const filePath = path.resolve(__dirname,fileName);
   try{
     let response = JSON.parse(fs.readFileSync(filePath));
     return response;
   }catch(error){
     return new Error("Unable to Read the DataBase");
   }
}
function writeToJsonFile(array){
    const filePath = path.resolve(__dirname,"../posts.json");
   try{
     fs.writeFileSync(filePath, JSON.stringify(array));
   }catch(error){
     throw new Error('Unable to Write to DataBase')
   }
}
let posts = [];
let users = [];
router.get("/post",authenticaticateJWT,(req,res)=>{
   try{
      posts = readJsonDate('../posts.json');
      users = readJsonDate('../users.json');
      let updatedPost = posts.map((postObj)=>{
            let user = users.find((userObj)=>userObj.uid===postObj.uid);
            if(user===undefined || !user){
                return {
                    id: postObj.id,
                    title: postObj.title,
                    description: postObj.description,
                    creationDate: postObj.creationDate,
                    uid: "Ananomyus",
                    reactions: {
                               love: postObj.reactions.love,
                               laugh: postObj.reactions.laugh,
                               likes: postObj.reactions.likes,
                            }
                }
            }else{
                return {
                    id: postObj.id,
                    title: postObj.title,
                    description: postObj.description,
                    creationDate: postObj.creationDate,
                    uid: `${user.firstName} ${user.lastName}`,
                    reactions: {
                               love: postObj.reactions.love,
                               laugh: postObj.reactions.laugh,
                               likes: postObj.reactions.likes,
                            }
                }
            }
      });
      res.status(200).json(updatedPost);
   }catch(error){
    res.statusMessage = "Unable to get the Posts";
    res.status(400).end();
   }
});
router.post('/createPost',authenticaticateJWT,(req,res)=>{
   try{
    let post = readJsonDate('../posts.json');
  
    let  { title, description, creationDate } = req.body;
    if(title.length===0){
      return res.status(400).json({message: "Title is empty"});
    }
    if(description.length===0){
      return res.status(400).json({message: "description shouldn't be empty"});
    }
    if(creationDate.length===0){
      return res.status(400).json({message: "creation date is empty"});
    }
    let newPost = {
      id:  crypto.randomUUID(),
      title,
      description,
      creationDate,
      uid: req.uid,
      reactions: {
        love: 0,
        laugh: 0,
        likes: 0
        }
    }
    post.push(newPost);
    writeToJsonFile(post);
    res.status(200).json({message: "Post added"});
    }
   catch(error){
     res.status(400).json({message: `${error.message}`});
   }
});

router.patch("/reaction",authenticaticateJWT, (req,res)=>{
    try{
      let posts = readJsonDate('../posts.json');
      const { reactiontype, id} = req.body;
        let array = posts.map(obj=>{
          if(obj.id===id){
            
            let pos = {
              ...obj,
              reactions: {
                ...obj.reactions
              }
            }
            switch(reactiontype){
              case "love": pos.reactions.love = obj.reactions.love + 1;
              break;
              case "laugh": pos.reactions.laugh = obj.reactions.laugh + 1;
              break;
              case "likes": pos.reactions.likes = obj.reactions.likes + 1;
              break;
             }
             return pos;
          }else{
            return obj;
          }
         });
         writeToJsonFile(array);
        res.status(200).json({message: "successful"});
    }catch(error){
     res.status(400).json({message: `${error.message}`});
    }
});

router.get('/canedit/:id',authenticaticateJWT, (req,res)=>{
  let id = req.params.id;
   try{
      let posts = readJsonDate('../posts.json');
      let post = posts.find((obj)=>obj.id===id);
      if(post && post.uid===req.uid){
         res.status(200).json({message: "success"});
      }else{
        throw new Error("Connot find the post");
      }
   }catch(error){
       res.status(400).json({message: "cannot edit the post"});
   }
});

router.patch("/editPost", authenticaticateJWT, (req,res)=>{
         try{
             let posts = readJsonDate("../posts.json");
             let { id, title, description} = req.body;
             let date = new Date();
             let array = posts.map(obj=>{
              if(obj.id===id){
                 return {
                  ...obj,
                  title: title,
                  description: description,
                  creationDate: date.toString(),
                  reactions: {
                    ...obj.reactions
                  }
                 }
              }else{
                return obj;
              }
             });
             writeToJsonFile(array);
             res.status(200).json({message: "successful"});
         }catch(error){
          res.status(400).json({message: "Unable to edit post"});
         }
});

module.exports = router;