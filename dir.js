
const fs=require('fs');
const path=require('path');
console.log(__dirname);
const mypath=path.join(__dirname,"ayushi");
console.log(mypath);
// fs.mkdirSync(mypath);
fs.rmdirSync(mypath);
