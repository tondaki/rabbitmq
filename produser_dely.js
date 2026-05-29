const amqp = require('amqplib');
async function sendDley(){
    const connection = await amqp.connect('amqp://localhost');
    const chennal = await connection.createChannel();

    const delayQueue = 'delay_queue';
    const mainQueue = 'main_queue';

    const rows = await db.query("SELELT * FROM outbox WHERE stauts=''");


    await chennal.assertQueue(mainQueue,{durable:true});
    await chennal.assertQueue(delayQueue,{
        durable:true,
        arguments:{
        'x-message-ttl': 5000, // تأخیر 5 ثانیه‌ای
        'x-dead-letter-exchange': '',
        'x-dead-letter-routing-key': mainQueue,
        'x-max-priority':10

        }
    })
    for(const row of rows){
        try{
            chennal.sendToQueue('orders',Buffer.from(row.payload));
            await db.query("UPDATE outbox SET status='sent' WHERE id=$1",[row.id]);
        }
        catch(err){
            console.log(err);
        }

    }

    const msg = "djdj";

    chennal.sendToQueue(delayQueue,Buffer.from(msg));

    setTimeout(()=>connection.close(),500);
}

sendDley();