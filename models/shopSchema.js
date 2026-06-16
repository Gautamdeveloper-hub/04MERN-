
import {model,Schema} from "mongoose"

const shopSchema = new Schema({
  username:{
    type:String,
    required:true
  },

  phone:{
    type:Number,
    required:true
  },
  message:{
    type:String,
    required:true
  }

})

export const Customer =new model("Customer" , shopSchema);