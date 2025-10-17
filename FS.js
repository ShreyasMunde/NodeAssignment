const fs=require("fs");

const data="this is a sample text file";
fs.writeFile("sample.txt",data,(err)=>{
    if(err){
        console.error("Error writing file:",err);
    }
    else{
        console.log("File written successfully");
    }
});


