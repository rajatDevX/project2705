const {Router}=require("express");
const authRouter=Router();
const authController=require('../controllers/auth.controller');

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post('/register',authController.registerUserController);

// authRouter.post('/register', (req, res) => {
//     try {
//         res.json({message:'User registered successfully'});
//     } catch (error) {
//         res.status(500).json({error:'Server error'});
//     }
// });
/**
 * @route POST /api/auth/login
 * @description Login a user, expects {email, password} in request body
 * @access Public
 */


authRouter.post('/login',authController.loginUserController);

module.exports=authRouter;
