const amqp = require('amqplib');
async function sendRPC(n){
    const connection = await amqp.connect('amqp://localhost');
    const chennal = await connection.createChannel();

    const queue = 'rec';
    const correlationId = randUUID();
    const replyTo = await chennal.assertQueue('',{exclusive:true});

    console.log('requst send ',n);

    chennal.consume(replyTo.queue,(msg)=>{
        if(msg.properties.correlationId === correlationId){
            console.log('respoen reivse',msg.content.toString());
            connection.close();
        }
    },{noAck:true});

    chennal.sendToQueue(queue,Buffer.from(n.toString(),{correlationId,replyTo:replyTo.queue}));






    
}

sendRPC(10);