import dotenv from 'dotenv'
import path from 'path'


dotenv.config({ path: path.resolve('./config/.env') })

console.log(process.env.PORT,"from env file");


export const env ={
    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URL
}
