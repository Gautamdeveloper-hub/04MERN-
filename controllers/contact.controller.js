
import { Customer } from "../models/shopSchema.js";

export const getHome = (req,res) =>{
  res.send("Welcome to Home")
}
export const postContact = async(req,res)=>{
   try {
    const response = req.body;
    const customer = await Customer.create(response);
    res.status(200).json({ msg: " Contact Successfully " });

   } catch (error) {
    res.status(400).json({msg:"Invalid Detalis"})
   }

}