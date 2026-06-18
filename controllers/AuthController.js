import User from "../Models/userModels.js";

export const registerPage = (req,res) =>{
    if(req.session.user){
        return res.redirect('/auth/dashboard')
    }
    res.render('auth/register',{
        title : 'Register',
        error : req.session.error || null,
        success : req.session.success || null
    })
}

export const registerUser = async(req,res)=>{
    const {username, email, password} = req.body
    //cek username pernah terdaftar
    const existingUser = await User.findOne({
        $or:[{email}, {username}]
    })
    if(existingUser){
        req.session.error = "Email or Username Already Exists!"
    }

    const newUser = new User({
        username,
        email,
        password,
        role : 'user'
    })

    await newUser.save()
    req.session.success = "New user has been registered!"
    res.redirect('/auth/login')
}

export const loginPage = (req,res) =>{
    if(req.session.user){
        return res.redirect('/auth/dashboard')
    }
    const error = req.session.error || null
    const success = req.session.success || null
    delete req.session.error
    delete req.session.success

    res.render('auth/login', {
        title : 'Login',
        error,
        success
    })
}

export const loginUser = async(req,res) =>{
    const {email, password} = req.body
    const user = await User.findOne({email})
    if(!user){
        req.session.error = "Email not found"
        return res.redirect('/auth/login')
    }

    //compare password
    const isMatch = await user.comparePassword(password)
    if(!isMatch){
        req.session.error = "Wrong Password"
        return res.redirect('/auth/login ')
    }

    //save session user
    req.session.user = {
        _id:user._id,
        username:user.username,
        email:user.email,
        role:user.role
    }

    return res.redirect('/auth/dashboard')

}

export const userDashbaord = async(req,res) =>{
    const user = req.session.user
    const allUsers = await User.find().select("-password")
    res.render('auth/user-dashboard'),{
        title:"User Dashboard",
        user,
        users: allUsers
    }
}

export const logOutUser = (req,res) =>{
    req.session.destroy((err)=>{
        if (err) console.error('Logout Error' + err)
            res.redirect('/auth/login')
    })
}