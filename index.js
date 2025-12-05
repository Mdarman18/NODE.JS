import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello Backend!");
});

app.listen(3000, () => console.log("Server running on port 3000"));

// require('dotenv').config() 
// const express=require("express");
// const app =express();
// const port=3000
// const new2={
//   "url": "https://openai.com/index/chatgpt/",
//   "title": "Introducing ChatGPT",
//   "published_date": "2022-11-30",
//   "author": "OpenAI",
//   "summary": "Announcement of ChatGPT: a conversational model fine-tuned from a GPT-3.5-series model using supervised fine-tuning and reinforcement learning from human feedback. The page explains training methods, shows example interactions, lists limitations, and describes iterative deployment and feedback channels.",
//   "sections": [
//     {
//       "heading": "Samples",
//       "content_snippet": "Example conversational exchanges showing how ChatGPT asks for clarification, admits mistakes, and responds to code debugging and hypothetical questions."
//     },
//     {
//       "heading": "Methods",
//       "content_snippet": "Model trained with supervised fine-tuning (trainers played both user and assistant) and Reinforcement Learning from Human Feedback (RLHF); reward models built from ranked model responses; Proximal Policy Optimization used for fine-tuning."
//     },
//     {
//       "heading": "Limitations",
//       "content_snippet": "ChatGPT may produce plausible-sounding but incorrect answers, is sensitive to prompt phrasing, can be overly verbose, and may sometimes respond to harmful instructions or exhibit bias."
//     },
//     {
//       "heading": "Iterative deployment",
//       "content_snippet": "This research release is part of OpenAI's iterative deployment to improve safety and usefulness; user feedback is solicited to discover issues."
//     },
//     {
//       "heading": "Feedback & Contest",
//       "content_snippet": "Users encouraged to submit feedback through the UI; a feedback contest (with API credit prizes) is linked for participation."
//     }
//   ],
//   "methods_details": {
//     "supervised_fine_tuning": "Human AI trainers provided conversations playing both sides and used model-written suggestions to help compose responses.",
//     "rlhf": "Comparison data of ranked model responses used to train a reward model; Proximal Policy Optimization (PPO) applied for RL fine-tuning."
//   },
//   "limitations_list": [
//     "May produce plausible-sounding but incorrect or nonsensical answers",
//     "Sensitive to small changes in input phrasing",
//     "Often verbose / overuses certain phrases",
//     "May respond to harmful instructions or show biased behavior"
//   ],
//   "example_sample": {
//     "user": "this code is not working like i expect — how do i fix it?",
//     "assistant_excerpt": "It’s difficult to say what’s wrong with the code without more context. Can you provide more information about what the code is supposed to do and what isn’t working as expected?"
//   },
//   "acknowledgments_excerpt": "Lists many contributors from OpenAI (researchers, engineers, and other team members).",
//   "related_links": [
//     "https://chatgpt.com",
//     "https://platform.openai.com",
//     "References and research papers linked on the page"
//   ],
//   "source_citation": "OpenAI blog — Introducing ChatGPT (Nov 30, 2022)"
// }


// app.get("/",(req,res)=>{
//     res.send("HELLO WORLD!")
// })
// app.get("/hello",(req,res)=>{
//     res.send("hello raja k haal ba ho ")
// })
// app.get("/login",(req,res)=>{
//     res.send("<h2>please login at chai and code </h2>")
// })
// app.get("/youtube",(req,res)=>{
//     res.send("<h3>Please suscribe to my channel.!</h3>")
// })
// app.get("/github",(req,res)  =>{
// res.json(new2)
// })
// app.listen(process.env.port,()=>{
//     console.log(`Example app listening on port ${  port}`);
// })