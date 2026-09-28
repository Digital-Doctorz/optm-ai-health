const f=require("fs");
const t=f.readFileSync(process.argv[2],"utf8").slice(0,6);
if(t!=="<h1>") throw new Error("file starts: "+t);