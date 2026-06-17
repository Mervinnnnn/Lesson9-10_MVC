import Biodata from "../Models/BiodataModels.js"

export const indexPage = (req,res) =>{
    res.render("index", {
        username : "Mervin",
        message : "This message is passed from controller"
    })
}

export const aboutPage = (req,res)=>{
    res.render("about", {
        message : "This about also come from controller"
    })
}

export const contactPage = (req, res)=>{
    res.render("contact")
}

export const biodataPage = async (req, res)=>{
    const biodatas = await Biodata.find().lean()
    res.render("biodata",{
        biodatas
    })
}

export const newBiodata = async(req,res)=>{
    const {name,hobby,age,game} = req.body
    const newBiodata = await Biodata.create({
        name: name,
        hobby: hobby,
        age: age,
        game: game
    })

    res.redirect("/biodata/biodatas")
}

export const editDataPage = async (req,res)=>{
    const biodata = await Biodata.findById(req.params.id).lean()
    res.render("biodata_edit", {
        biodata
    })
}

export const updatedDataPage = async (req,res)=>{
    await Biodata.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/biodata/biodatas')
}

export const deletData = async (req,res)=>{
    await Biodata.findByIdAndDelete(req.params.id).lean()
    res.redirect('/biodata/biodatas')
}
