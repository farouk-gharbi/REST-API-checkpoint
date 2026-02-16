const Contact = require("../Models/Contact")

exports.AddContact = async(req, res)=>{

    try {

        const found = await Contact.find({email : req.body.email})
        if (found.length != 0 ) {
            return res.status(400).send({msg : "Email already exists"})
        }

        if (req.body.age < 18) {
            return res.status(400).send({msg : " Too Young to be a contact"})
        }
        const contacttoadd = new Contact(req.body)

        await contacttoadd.save()

        res.status(200).send({msg : "Contact Added successfully", contacttoadd})


    } catch (error) {
        res.status(500).send({msg : "Could not add contact"})
    }
}

exports.GetAllContacts =  async(req, res)=>{

    try {
        const contacts = await Contact.find()

        res.status(200).send({msg : "List of Allcontacts", contacts})
    } catch (error) {
        res.status(500).send({msg : "Could not get contacts"})
    }
}

exports.GetOneContact = async(req, res)=>{
    
    try {
        const {id} = req.params

        const found = await Contact.findById(id)

        res.status(200).send({msg : "Contact found", found})

    } catch (error) {
        res.status(500).send({msg : "Could not get contact"})
    }
}

exports.UpdateContact = async(req, res)=>{
    try {
        const {id} = req.params

        await Contact.findByIdAndUpdate(id, {$set : req.body})

        res.status(200).send({msg : "Contact updated successfully"})


    } catch (error) {
        res.status(500).send({msg : "Could not update contact"})
    }
}

exports.DeleteContact = async(req, res)=>{

    try {
        const {id} = req.params

        await Contact.findByIdAndDelete(id)

        res.status(200).send({msg : "Contact deleted successfully"})
    } catch (error) {
        res.status(500).send({msg : "Could not delete contact"})
    }
}