import { createClient } from "redis";

export const redisClient = createClient({
  username: "default",
  password: "ofbSVjBOEl88KkNd0s8GnPNh0FLn8aHb",
  socket: {
    host: "redis-15865.c338.eu-west-2-1.ec2.redns.redis-cloud.com",
    port: 15865,
  },
});

redisClient.on("error", (err) => console.log("Redis Client Error", err));

await redisClient.connect();

await redisClient.set("foo", "bar");
const result = await redisClient.get("foo");
console.log(result);
