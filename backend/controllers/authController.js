const User = require(
    "../models/User"
);

const bcrypt = require(
    "bcryptjs"
);

const jwt = require(
    "jsonwebtoken"
);

/* =========================
   Signup
========================= */

const signup =
async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        const existingUser =
        await User.findOne({
            email
        });

        if(existingUser) {

            return res.status(400)
            .json({

                success: false,

                message:
                "User already exists"
            });
        }

        const hashedPassword =
        await bcrypt.hash(
            password,
            10
        );

        const user =
        await User.create({

            name,

            email,

            password:
            hashedPassword
        });

        const token =
        jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }
        );

        res.status(201).json({

            success: true,

            message:
            "Signup Successful",

            token,

            user
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message:
            "Server Error"
        });
    }
};

/* =========================
   Login
========================= */

const login =
async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        /* =========================
           Check User
        ========================= */

        const user =
        await User.findOne({
            email
        });

        if(!user) {

            return res.status(400)
            .json({

                success: false,

                message:
                "Invalid Email"
            });
        }

        /* =========================
           Compare Password
        ========================= */

        const isMatch =
        await bcrypt.compare(

            password,

            user.password
        );

        if(!isMatch) {

            return res.status(400)
            .json({

                success: false,

                message:
                "Invalid Password"
            });
        }

        /* =========================
           Generate JWT
        ========================= */

        const token =
        jwt.sign(

            {
                id: user._id
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }
        );

        /* =========================
           Response
        ========================= */

        res.status(200).json({

            success: true,

            message:
            "Login Successful",

            token,

            user
        });

    } catch(error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message:
            "Server Error"
        });
    }
};

module.exports = {

    signup,

    login
};