// const userModel = require("../models/user.model")
// const bcrypt = require("bcryptjs")
// const jwt = require("jsonwebtoken")
// const blacklistTokenModel = require("../models/blacklist.model")


// /**
//  * @name registerUserController
//  * @description register a new user,expect a username,email and password
//  * @access Public
//  */

// async function registerUserController(req, res) {

//     const { username, email, password } = req.body

//     if (!username || !email || !password) {
//         return res.status(400).json({ 
//             message: "Please provide all required fields" })
//     }

//     const isuserAlreadyExist = await userModel.findOne({ 
//         $or: [{ username }, { email }]
//     })

//     if (isuserAlreadyExist) {
//         return res.status(400).json({ 
//             message: "Account already exists with this username or email"
//         })
//     }

//     const hash = await bcrypt.hash(password, 10)

//     const user = await userModel.create({ 
//         username, 
//         email, 
//         password: hash 
//     })

//     const token = jwt.sign(
//         { id: user._id }, 
//         process.env.JWT_SECRET,
//          { expiresIn: "1d"}
//     )
//     res.cookie("token", token)
// //     res.cookie("token", token, {
// //     httpOnly: true,
// //     secure: false,
// //     sameSite: "lax",
// //     maxAge: 24 * 60 * 60 * 1000
// // })

//     res.status(201).json({ 
//         message: "User registered successfully",
//         user: {
//             id: user._id,
//             username: user.username,
//             email: user.email
//         }
//     })
// }

// /**
//  * @name loginUserController
//  * @description login an existing user,expect a username,email and password
//  * @access Public
//  */

// async function loginUserController(req, res) {
//      const { email, password } = req.body

//      const user = await userModel.findOne({ email})

//      if (!user) {
//         return res.status(400).json({ 
//             message: "Invalid email or password" 
//         })
//      }

//         const isPasswordValid = await bcrypt.compare(password, user.password)

//         if (!isPasswordValid) {
//             return res.status(400).json({ 
//                 message: "Invalid email or password" 
//             })
//         }

//         const token = jwt.sign(
//             { id: user._id },
//             process.env.JWT_SECRET,
//             { expiresIn: "1d" }
//         )
//         res.cookie("token", token)
// //         res.cookie("token", token, {
// //     httpOnly: true,
// //     secure: false,
// //     sameSite: "lax",
// //     maxAge: 24 * 60 * 60 * 1000
// // })

//         res.status(200).json({
//             message: "User logged in successfully",
//             user: {
//                 id: user._id,
//                 username: user.username,
//                 email: user.email
//             }
//         })
// }

// /**
//  * @name logoutUserController
//  * @description clear the token from the cookie and add it to the blacklist
//  * @access Public
//  */

// async function logoutUserController(req, res) {
//     const token = req.cookies.token

//     if(token) {
//         await blacklistTokenModel.create({ token })
//     }
//      res.clearCookie("token")

//      res.status(200).json({
//         message: "User logged out successfully"
//      })
// }

// /**
//  * @name getMeController
//  * @description get the current logged in user details
//  * @access Private
//  */
// async function getMeController(req, res) {
//     const user = await userModel.findById(req.user.id)

//     res.status(200).json({
//         message: "User details fetched successfully",
//         user: {
//             id: user._id,
//             username: user.username,
//             email: user.email
//         }
//     })
// }

// module.exports = {
//      registerUserController,
//      loginUserController,
//      logoutUserController,
//      getMeController
//   }


const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../models/blacklist.model");

// Cookie configuration for local and production environments
const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/"
};

/**
 * @name registerUserController
 * @description Register a new user
 * @access Public
 */
async function registerUserController(req, res) {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const isUserAlreadyExist = await userModel.findOne({
            $or: [{ username }, { email }]
        });

        if (isUserAlreadyExist) {
            return res.status(400).json({
                message: "Account already exists with this username or email"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hash
        });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, cookieOptions);

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Internal server error during registration"
        });
    }
}

/**
 * @name loginUserController
 * @description Login an existing user
 * @access Public
 */
async function loginUserController(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password"
            });
        }

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error during login"
        });
    }
}

/**
 * @name logoutUserController
 * @description Logout user and blacklist the token
 * @access Public
 */
async function logoutUserController(req, res) {
    try {
        const token = req.cookies.token;

        if (token) {
            await blacklistTokenModel.create({ token });
        }

        res.clearCookie("token", {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            path: "/"
        });

        return res.status(200).json({
            message: "User logged out successfully"
        });

    } catch (error) {
        console.error("Logout error:", error);

        return res.status(500).json({
            message: "Internal server error during logout"
        });
    }
}

/**
 * @name getMeController
 * @description Get currently logged-in user details
 * @access Private
 */
async function getMeController(req, res) {
    try {
        const user = await userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Get user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
};
