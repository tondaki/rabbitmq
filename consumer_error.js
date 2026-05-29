const amqp = require('amqplib');

async function reisve(){
    try{
        const connection = await amqp.connect('amqp://localhost');
        const chennal = await connection.createChannel();
        const exchange = 'logs_direct';
        const routingKey = 'error';
        await chennal.assertExchange(exchange,'direct',{durable:false})
        const q = await chennal.assertQueue('',{exclusive:true});
        chennal.bindQueue(q.queue,exchange,routingKey);
            chennal.consume(q.queue,(msg)=>{
            console.log("✅ پیام دریافت شد:", msg.content.toString());

        },{noAck:true}); // تایید گرفتن پیام ها 
    }
    catch(error){
         
        console.error("❌ خطا:", error);

    }
   

}

reisve();