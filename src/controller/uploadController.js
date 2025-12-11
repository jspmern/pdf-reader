import { loadPdfHandler } from "../rag/rag.js";

export const uploadControllerHandler=async (req,res)=>{
  loadPdfHandler(req.file.filename);
    res.send({status:"File uploaded successfully" });
}