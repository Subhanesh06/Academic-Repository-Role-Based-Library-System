import mongoose from "mongoose";
const journal_information=mongoose.Schema(
    {
      faculty_name:
      {
        type:String,
        required:true,
      },
      title_of_journal:
      {
        type:String,
        required:true,
      },
      title_of_paper:
      {
        type:String,
        required:true,
      },
      Journal_Name:
      {
        type:String,
        required:true,
      },
      page_no:
      {
        type:String,
        
      },
      vol_no:
      {
        type:String,
        required:true,
      },
      issue_no:
      {
        type:String,
        required:true,
      },
      year_of_pubication:
      { type:String,
        required:true,
      },
      ISSN_or_ISBN:
      {
        type:String,
        required:true,
      },
      Impact_factor:
      {type:String,
      required:true
      
      },
      Number_of_Co_Authors:
      {type:String,
       required:true,
      },
      Type_of_author:
      {type:String,
        required:true,
       },
      UGC_approved:
       {type:String,
        required:true,
       },
      DOI:
       {type:String,
        required:true,
       },
       Descritption:
       {
        type:String,
        
       },
      }
);
export const Jinfo = mongoose.model("Jinfo",journal_information);