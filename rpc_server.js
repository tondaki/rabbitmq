const amqp = require('amqplib');
async function startSever(){
    const connection = await amqp.connect('amqp://localhost');
    const chennal = await connection.createChannel();

    const queue = 'hello';
    await chennal.assertQueue(queue,{durable:false})

    chennal.consume(queue,async (msg)=>{
        const n = Number(msg.content.toString());
        console.log('dreft shod');

        // عمل پرداش ساده 
        const result = fibo(n)

        chennal.sendToQueue(msg.properties.replyTo,Buffer.from(result.toString(),{correlationId : msg.properties.correlationId}));
        chennal.ack(msg);
        
    })

    function fibo(n){
        if(n < 2) return n
        return fibo(n-1) + fibo(n -2)
    }
}

startSever()
