
import dotenv from "dotenv";
dotenv.config({path:"../../.env" });
 import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
 import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
 import { OpenAIEmbeddings } from "@langchain/openai";
  import { PineconeStore } from "@langchain/pinecone";
import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
 import path from "path";
 //embeddings
 const embeddings = new OpenAIEmbeddings({
  model: "text-embedding-3-small"
});
//pinecone client
const pinecone = new PineconeClient();
//pinecone index
const pineconeIndex =pinecone.Index("pdf-index");
//vector store
export const vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
  pineconeIndex,
  maxConcurrency: 5,
});
//load pdf and chunk text
export const loadPdfHandler=async (filename)=>{
const contentUrl=path.join(process.cwd() ,'tmp','my-uploads',filename);
const loader = new PDFLoader(contentUrl,{splitPages: false});
const doc = await loader.load();
 chunkTextHandler(doc);
}
const chunkTextHandler=async(data)=>{
 try {
     const textSplitter = new RecursiveCharacterTextSplitter({
     chunkSize: 500,
     chunkOverlap:100,
   });
   const allSplits = await textSplitter.splitText(data[0].pageContent);
    const dataForVectorIndex= allSplits.map((text) => ({ pageContent: text,metadata:{source:"pdf"} }) );
   //store in vector db
    let vectorIndex=await vectorStore.addDocuments(dataForVectorIndex);
    console.log("Data stored in vector index:", vectorIndex);
 } catch (error) {
    console.error("Error in chunkTextHandler:", error);
 }
}
 


