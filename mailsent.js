// In This File We Write Code for Sending Mail by using Nodemailer

import nodemailer from "nodemailer";

// This Code is Use for transfer Protocol
const transporter=nodemailer.createTransport({
    secure:true,
    host:"smtp.gmail.com",
    port:465,
    auth:{
    user:"your Email",
    pass:"Your App Password"
    }
})
// This Code is Use for Sending Mail

export const sendMail=async(to,Sub,Message)=>{
    try {
        await transporter.sendMail({
            to:to,
            subject:Sub,
            html:Message
        })

    } catch (error) {
       console.log(error) 
    }
}