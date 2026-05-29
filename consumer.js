const amqp = require('amqplib');
const redis = require(redis).createClient();
async function reisveMsg(){
    try{
        const connection = await amqp.connect('amqp://localhost');
        const chennal = await connection.createChannel();

        const queue = 'hello';
        await chennal.assertQueue(queue,{durable:false}); // صف پایدار میشه ساخت تایید صف
        chennal.prefetch(1); // در لحطه یه پیا م بگیره
        chennal.prefetch(50);
        chennal.consume('orders',async (msg)=>{
            const data = JSON.parse(msg.content.toString());
            const exists = await redis.get(data.messageId);
            if(exists) return chennal.ack(msg);
        })
        await redis.set(data.messageId,"processed");
        chennal.consume(queue,(msg)=>{

            console.log("✅ پیام دریافت شد:", msg.content.toString());
            chennal.reject(msg,false)

        },{noAck:true}); // تایید گرفتن پیام ها 
        chennal.prefetch(50);
        let batch = [];
        const MAX_BATCH = 20;
        const BATCH_SIZE = 10;
        chennal.consume(queue,(msg)=>{
            if(!msg){
                return;
            }
            if(batch.length >= MAX_BATCH){
                console.log("kdjfjfd");
                return chennal.reject(msg,false);
            }
            batch.push(msg);
            if(batch.length === MAX_BATCH){
                processBatch(batch);
                batch = [];
            }
            if(batch.length >BATCH_SIZE){

                processBatch(batch,chennal);
            }
            if(batch.length >BATCH_SIZE){
                
                const message = batch;
                batch = [];

                Promise.all(message.map(async (m)=>{
                    const data = JSON.parse(m.content.toString());
                    await processOrder(data);
                    chennal.ack(m);
                }))
            }
        })
        
        function processBatch(batch,chennal){
            batch.forEach((msg)=>{
                console.log(msg.cotent.toString());
                chennal.ack(msg);
            });
    
        

    }
}

    catch(error){
         
        console.error("❌ خطا:", error);

    }
    
    
}
   




reisveMsg();