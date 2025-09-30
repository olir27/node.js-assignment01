import express from "express"
import fs from "fs"

const app = express()
app.use (express.json());

// const bookStore = [
//     {"id":1,"BookName":"ambition","author":"abdulkalam","year":"2005"},
//     {"id":2,"BookName":"HardWork","author":"olir","year":"2025"},
//     {"id":3,"BookName":"Development","author":"Uki","year":"2022"}
// ]

app.get('/books',(req,res) =>{
    res.setHeader('Content-Type', 'application/json');
    const data =  fs.readFileSync("book.json")
    const responseData =JSON.parse(data);
    res.json(responseData)
})

app.get('/books/:id',(req,res) => {
    const id = parseInt(req.params.id);
    console.log(typeof id)
   
    const data =  fs.readFileSync("book.json");
    const responseData =JSON.parse(data);

    const filteredData = responseData.filter((item) => {
        if(item.id === id){
            return item
        }
    })
    res.json(filteredData)
})

app.post('/books',(req,res)=> {
    const reqBody = req.body
    console.log('reqBody')

    const data =  fs.readFileSync("book.json");
    const responseData =JSON.parse(data);

    responseData.push(reqBody)
    fs.writeFileSync('book.json', JSON.stringify(responseData))

    res.send(reqBody)
})

app.put('/books/:id',(req,res) => {
    const reqId = parseInt(req.params.id);
    const reqBody = req.body;
    
    const data =  fs.readFileSync("book.json");
    const responseData =JSON.parse(data);

    let filteredData = responseData.filter((item) => {
        if(item.id === reqId){
            return item
        }
    })

    filteredData = {...filteredData[0],...reqBody};

    // find index

    const index = responseData.findIndex((item) => item.id === reqId);

    responseData[index] = filteredData;
    fs.writeFileSync('book.json',JSON.stringify(responseData));
    res.send(reqBody)
    
})

app.delete('/books/:id', (req,res) => {
    const reqId = parseInt(req.params.id);
    
    const data =  fs.readFileSync("book.json");
    let responseData = JSON.parse(data);

    const index = responseData.findIndex((item) => item.id === reqId);
    
    responseData.splice(index,1);
    
    fs.writeFileSync('book.json', JSON.stringify(responseData));

    res.send({
        message:"book deleted"
    })

})


app.listen(3002,()=> {
    console.log('server running at http://localhost:3002/')
})