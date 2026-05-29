const amqp = require('amqplib');

async function reisve(){
    try{
        const connection = await amqp.connect('amqp://localhost');
        const chennal = await connection.createChannel();

        const queue = 'hello';
        const exchange = 'logs_direct';
        const routingKey = 'info';
        await chennal.assertExchange(exchange,'direct',{durable:false})
        const q = await chennal.assertQueue('',{exclusive:true}); // اسم موثت و برای همین کانشنن
        chennal.bindQueue(q.queue,exchange,routingKey); // 'user.*' // topic 
        chennal.consume(q.queue,(msg)=>{
            console.log("✅ پیام دریافت شد:", msg.content.toString());

        },{noAck:true}); // تایید گرفتن پیام ها 

    }
    catch(error){
         
        console.error("❌ خطا:", error);

    }
   

}
reisve();