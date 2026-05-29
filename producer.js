const amqp = require('amqplib');
async function sendMsg() {
    try{
        const connection = await amqp.connect('amqp://localhost');
        const chennal = await connection.createChannel();
        const queue = 'hello';
        const exchange = 'logs_direct';
        const msg = {
            text: "پیام تست برای Retry",
            retryCount: 0
        };
        await chennal.assertExchange(exchange,'direct',{durable:false});
        const routingKey = 'error';
        chennal.publish(exchange,routingKey,Buffer.from(msg));
        await chennal.assertQueue(queue,{durable:false});
        chennal.sendToQueue('orders',Buffer.from(JSON.stringify({orderId:123,mesage:Date.now()})));
        chennal.sendToQueue(queue,Buffer.from(msg),{persistent:true,priority:1},(err,ok)=>{
            if (err) console.log("nack");
            else console.log('ack');
        }); // پیام پایدار
        chennal.sendToQueue('main_queue',Buffer.from(JSON.stringify(msg)),{persistent:true})
        console.log("📤 پیام ارسال شد:", msg);

        setTimeout(()=>{
            connection.close();
            process.exit(0);
            
        },500)
    }   
    catch(error){
        console.error("❌ خطا:", error);

    } 
}

sendMsg();