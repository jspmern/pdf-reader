import { getUserInput } from "../chat.js";
import { vectorStore } from "../rag/rag.js";

export const chatControllerHandler= async (req, res) => {
    const msg=req.body.message;
    let result= await vectorStore.similaritySearch(msg,3);
    let preparedContext=result.map((doc)=>doc.pageContent).join("\n");
    let userQuery=`
    Question: ${msg}
    Context: ${preparedContext}
    answer:
    `;
    const response = await getUserInput(userQuery);
   const chatmsg= response.choices[0].message.content;
    res.send({message:chatmsg});
}