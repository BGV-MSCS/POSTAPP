const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const filePath = path.resolve(__dirname, "../users.json");
const { generateToken } = require("../utilities");
const crypto = require("crypto");
const { authenticaticateJWT } = require("./authValidator");

let data=[];
function readJsonDate() {
  try {
    data = JSON.parse(fs.readFileSync(filePath));
  } catch (error) {
    throw new Error("Unable to Read the DataBase");
  }
}
function writeToJsonFile() {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data));
  } catch (error) {
    throw new Error("Unable to Write to DataBase");
  }
}

function checkExstance(email, passcode) {
  return data.every(
    (obj) => obj.emailAddress !== email || obj.password !== passcode
  );
}

router.post("/createAccount", (req, res) => {
  try {
    const { emailAddress, password, firstName, lastName } = req.body;
    if(emailAddress.length===0){
        throw new Error("EmailAddress Required");
    }
    if(firstName.length===0){
        throw new Error("FirstName Required");
    }
    if(lastName.length===0){
        throw new Error("lastName Required");
    }
    if(password.length===0){
        throw new Error("Password Required");
    }
    readJsonDate();
    if (checkExstance(emailAddress, password)) {
      let uuid = crypto.randomUUID();
      let obj = {
        uid: uuid,
        emailAddress,
        password,
        firstName,
        lastName,
      };
      data.push(obj);
      writeToJsonFile();
      res.statusMessage = "Account Created Successfully";
      res.status(200).json({message:"Account Created Successfully"});
    } else {
      throw new Error("User Already Exists with this mail");
    }
  } catch (error) {
    res.statusMessage = `Error Message: ${error.message}`;
    res.status(400).json({message: `${error.message}`});
  }
});

router.post("/login", (req, res) => {
  const { emailAddress, password } = req.body;
  try {
    readJsonDate();
    let user = data.find(
      (obj) => obj.emailAddress === emailAddress && obj.password === password
    );
    if (user) {
      let token = generateToken(user.uid);
      res.cookie('jwt', token, { httpOnly: true,sameSite: 'Lax',secure: false });
      res.statusMessage = "Login SuccessFully";
      res.status(200).end();
    } else {
      throw new Error("No User Exist with this Email Address");
    }
  } catch (error) {
    res.statusMessage = `Error Message: ${error.message}`;
    res.status(400).end();
  }
});

router.get('/loggedUser', authenticaticateJWT,(req,res)=>{
   try{
       readJsonDate();
       console.log("the user iD: ,", req.uid);
       let user = data.find((obj)=>obj.uid===req.uid);
       if(user){
           res.status(200).json({message: `${user.firstName} ${user.lastName}`});
       }else{
         throw new Error("Unable to find the user");
       }
   }catch(error){
       res.statusMessage = error.message;
       res.status(400).end(); 
   }
});


router.post("/logout", (req, res) => {
  try {
    res.clearCookie("jwt", { httpOnly: true,sameSite: 'Lax',secure: false });
    res.statusMessage = "LoggedOut Successfuly";
    res.status(200).end();
  } catch (error) {
    res.statusMessage = "Unable to Logout";
    res.status(400).end();
  }
});

module.exports = router;
