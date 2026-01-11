const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.send("Hello Express!");
});

app.get("/home",(req,res)=>{
    res.send("Home Page");
});

app.post("/login", (req,res)=>{
    res.json({message:"Login Successful"});
});
app.get("/test",(req,res,next)=>{
    console.log("step 1 executed");
    next();
},(req,res)=>{
    console.log("step 2 excuted");
    res.send("Request Completed")
});

const logger=(req,res,next)=>{
console.log(`${req.method} ${req.url}`)
next();
};
app.get("/logs", logger ,(req,res)=>{
res.send("Welcome Home");
});


// const auth=(req,res,next)=>{
//     const isLoggedIn = false;
//     if(isLoggedIn){
//         next();
//     }else{
//         res.status(401).send("unauthorized");
//     }
// };
// app.get("/dashboard",auth,(req,res)=>{
//     res.send("welcome to dashboard")
// });
const auth=(req,res,next)=>{
    const isLoggedIn = true;
    if(isLoggedIn){
        next();
    }else{
        res.status(401).send("unauthorized");
    }
};
app.get("/dashboard",auth,(req,res)=>{
    res.send("welcome to dashboard")
});

app.route("/student")
.get((req,res)=>
{
    res.send("get student");
    console.log("this is a get method");
});

app.route("/student")
.get((req,res)=>
{
    res.send("get student")
    console.log("this is a get method")
})
.post((req,res)=>{
res.send("add studnet")
console.log("this is a post method")
})

.put((req,res)=>{
    res.send("update studnet")
    console.log("this is a put methods");

});

app.get("/para/:id",(req,res)=>{
console.log(req.params);
console.log(req.params.id);
res.send(`user ID is ${req.params.id}`);
});
app.get("/para/:dept/:roll", (req,res)=>{
    console.log(req.params);
    res.json(req.params);
});
app.get("/search",(req,res)=>{
    console.log(req.query);
    res.json(req.query);
});

app.get("/404", (req,res)=>{
    res.status(404).send("not found");
});

app.use((req,res)=>{
    res.status(404).json({
        error:"api route not found"
        
    });
});
app.listen(3000,()=>{
    console.log("server running on port http://localhost:3000");
});