const {Router}=require("express");
const authRouter=Router();
const authController=require('../controllers/auth.controller');
const authMiddleware=require("../middlewares/auth.middleware");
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


/**
 * @route GET /api/auth/logout
 * @description Logout a user by clearing the token cookie
 * @access Public
 */

authRouter.get('/logout',authController.logoutUserController);
/**
 * @route GET/api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController);


module.exports=authRouter;
