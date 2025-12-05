import express from "express";
const app=express();
const port=3000;

app.get("api/jokes",(req,res) =>{
const jokes = [
  {
    id: 1,
    title: "Bug in the Code",
    content: "Why donot programmers like nature? Because it has too many bugs."
  },
  {
    id: 2,
    title: "Java Developers",
    content: "Why do Java developers wear glasses? Because they donot C#."
  },
  {
    id: 3,
    title: "Computer Break",
    content: "I told my computer I needed a break, and it said: 'No problem — I wll go to sleep.'"
  },
  {
    id: 4,
    title: "JS Developer",
    content: "Why was the JavaScript developer sad? Because he didnot know ."
},
];

res.send(jokes);

});
// app.get("/",(req,res)=>{
//     res.send("hello ji!")
// });
app.listen(port,()=>{
    console.log(`server http://localhost:${port}/api/jokes`)
});