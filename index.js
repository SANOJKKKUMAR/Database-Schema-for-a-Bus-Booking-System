const express = require('express');
const app = express();


const mysql = require("mysql2/promise");

async function main() {
    try{
        const DB = await mysql.createConnection({
    user :'root',
    host :'localhost',
    password :'Sanoj@500r7',
    
});

 await DB.execute(`
    create database  if  not exists BusBook
    
    `)

    console.log("data base create secsesfully");

    
await DB.changeUser({ database: 'BusBook' });


// Buses Table:
// This table will store information about available buses.
// Columns: id, busNumber, totalSeats, availableSeats
// Bookings Table:
// This table will store seat bookings.
// Columns: id, seatNumber
// Payments Table:
// This table will store payment information.
// Columns: id, amountPaid, paymentStatus


    await DB.execute(`create table  if not exists User(
        Id int  AUTO_INCREMENT primary key ,
        Name varchar(50),
        Email varchar(50)
        

        )`);

        await DB.execute(`create table if not exists Buses(
            Id  int,
            busNumber int,
             totalSeats int,
              availableSeats int
            
               )`);

               await DB.execute(`create table if not exists Booking(
               Id int ,
                seatNumber int
                
                )`);


                await DB.execute(`create table if not exists Payments (
                    Id int ,
                     amountPaid int,
                      paymentStatus char
                    )`)

        console.log("table creted");
    
    }
    catch(eror){
console.error("❌ Error creating database:", eror);
    };
    
}

main();

// app.get('/',(req,res)=>{

//     res.send("this is home page ");
// })

// app.get("/about",(req,res)=>{
//     res.send("this is about page");
// });

app.listen(3000,()=>{
    console.log("run on  http://localhost3000");
})