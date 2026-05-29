const redis = require("redis").createClient();
async function publishMsg() {
  const topic = "news-topic";
  const msg = "بتبیب";
  try {
    await redis.publish(topic, msg);
    console.log(`msg ${msg} subject ${topic}`);
  } catch (error) {
    console.error(`error ${error}`);
  }
}

publishMsg();
