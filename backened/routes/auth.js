
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
var bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
var fetchUser = require('../middleware/fetchUser')

const JWT_Secret = "Manjoori$agoodboy"

//ROUTE 1:   Create new user using: POST "/api/auth/createuser"
   router.post('/createuser', [
   body('name', 'Minimum 3 characters required').isLength({ min: 3 }),
   body('email', 'Please enter a valid email').isEmail(),
   body('password', 'Password should be at least 5 characters').isLength({ min: 5 })
   ], async (req, res) => {
      let success = false
  const errors = validationResult(req);
// ❌ Validation errors
   if (!errors.isEmpty()) {
    return res.status(400).json({ success, errors: errors.array() });
   }
// check wheather the user whith this email exist already
try {
   let user = await User.findOne({email: req.body.email}) 
   if(user){
      return res.status(400).json({ success, error : "This Email is already exists"})
   }

   const salt = await bcrypt.genSaltSync(10);
   secPass = await bcrypt.hash(req.body.password, salt)
//create a new users
   user = await User.create({
      name: req.body.name,
      password: secPass,
      email: req.body.email,
   })
   const data = {
      user:{
         id: user.id
      }
   }
   const authtoken = jwt.sign(data, JWT_Secret);
   // console.log(jwtData);
   success = true
   res.json({success, authtoken})

   // res.json({"Nice": "Thik Hai!!"})
   } catch (error) {
   console.error(error.message);
   res.status(500).send("inetrnal server Error Occured")

}
});

//ROUTE 2: authenticate user using: POST "/api/auth/login"
   router.post('/login', [
   body('email', 'Please enter a valid email').isEmail(),
   body('password', 'Password should not be blank').exists()
   ], async (req, res) => {
      let success = false
  // Validation errors
  const errors = validationResult(req);
   if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
   }
   
   const {email, password} = req.body;
   try {
      let user = await User.findOne({email});
      if(!user){
         success = false

         return res.status(400).json({ errors: " Email login with corrrect Values" });
      }

      const passCompare = await bcrypt.compare(password, user.password);
      if(!passCompare){
         success = false
         return res.status(400).json({ errors: " Pass login with corrrect Values" });
      }
      const data = {
      user:{
         id: user.id
      }
   }
   const authtoken = jwt.sign(data, JWT_Secret);
   success = true;
   res.json({success, authtoken})
   } catch (error) {
      console.error(error.message);
      res.status(500).send("Server Error")
   }
   })

//ROUTE 3: Get Users details using: POST "/api/auth/getuser". Login Required
router.post('/getuser', fetchUser, async (req, res) => {    
try {
   var userId = req.user.id;
   const user = await User.findById(userId).select("-password")
   res.send(user)
}catch (error) {
   console.error(error.message);
   res.status(500).send("Server Error")
}
})
module.exports = router;
