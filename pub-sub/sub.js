const redis = require("redis").createClient();

async function subscribeToTopic() {
  const topic = "new-topic";
  try {
    await redis.subscribe(topic);
    console.log(`topic ${topic}`);
  } catch (error) {
    console.error("");
    return;
  }
}

redis.on("msg", (channel, message) => {
  console.error(channel, message);
});

redis.on("error", (err) => {
  console.error("error", err);
});

process.on("SIGINT", () => {
  // crtl + c
  console.log("close");
  redis.unsubscribe();
  redis.quit();
  process.exit();
});

subscribeToTopic();

// BLPOP = Block Left Popیعنی اگر لیست خالی باشد، منتظر می‌ماند تا یک مقدار از ابتدای لیست اضافه شود.
// BRPOP = Block Right Popیعنی اگر لیست خالی باشد، منتظر می‌ماند تا یک مقدار از انتهای لیست اضافه شود.
// عدد آخر timeout است و:

// timeout = 0 یعنی: بی‌نهایت منتظر بمان
// تا زمانی که یک آیتم جدید وارد لیست شود.

// یعنی دستور به صورت بلاک‌شونده، بدون زمان پایان، فعال می‌ماند.

// به این معنی:

// اگر لیست خالی باشد → منتظر می‌ماند
// همین که یک عنصر داخل لیست push شود → بلافاصله همان را برمی‌گرداند

// اگر لیست خالی نباشد:
// BLPOP یا BRPOP اصلاً منتظر نمی‌مانند و فورا اولین مقدار را از لیست پاپ و برمی‌گردانند.
