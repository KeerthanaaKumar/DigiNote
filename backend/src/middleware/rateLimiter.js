import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) =>{
    // Exempt GET requests from rate limiting
    if(req.method === "GET") {
        return next();
    }

    try{
        const {success} = await ratelimit.limit("my-rate-limit");

        if(!success) {
            return res.status(429).json({
                message:"Too many requests, please try again after some time"
            })
        }

        next()
    }
    catch (error){
        console.log("Rate limit error", error)
        next(error)
    }
}

export default rateLimiter;