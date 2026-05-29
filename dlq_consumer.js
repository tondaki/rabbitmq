const amqp = require('amqplib');

async function consumerDLQ(){
    const connection = await amqp.connect('amqp://localhost');
    const chennal = await connection.createChannel();

    await chennal.assertQueue('dlq_queue',{durable:true});

    chennal.consume('dlq_queue',(msg)=>{
        console.log('khrab',msg.content.toString());
        chennal.ack(msg);

    })
    
}

consumerDLQ();