const amqp = require('amqplib');

async function setup(){
    const connection = await amqp.connect('amqp://localhost');
    const chennal = await connection.createChannel();

    await chennal.assertExchange('dlx_exchange','direct',{durable:true});
    await chennal.assertQueue('dlq_queue',{durable:true});
    chennal.bindQueue('dlq_queue','dlx_exchange','dlq');

    await chennal.assertQueue('main_queue',{durable:true,arguments:{
        'x-dead-letter-exchange':'dlx_exchange',
        'x-dead-letter-routing-key':'dlq'
    }})
    await channel.assertExchange('retry_exchange', 'direct', { durable: true });
    await channel.assertQueue('retry_5s_queue', {
    durable: true,
    arguments: {
      'x-message-ttl': 5000,
      'x-dead-letter-exchange': '',
      'x-dead-letter-routing-key': 'main_queue'
    }
  });
    channel.bindQueue('retry_5s_queue', 'retry_exchange', 'retry_5s');
    await channel.assertQueue('retry_30s_queue', {
        durable: true,
        arguments: {
        'x-message-ttl': 30000,
        'x-dead-letter-exchange': '',
        'x-dead-letter-routing-key': 'main_queue'
        }
    });
  channel.bindQueue('retry_30s_queue', 'retry_exchange', 'retry_30s');

  console.log("✔️ همه صف‌ها و Exchangeها ساخته شدند");

  await connection.close();



}

setup();

// dircet // مستقیم 

// fanout همه پیام ها 

// topic  بر اساس الگو