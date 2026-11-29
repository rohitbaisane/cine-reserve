import { db } from "@cine-reserve/core/db";
import { sql } from "drizzle-orm"; 


export const handler = async (event: { body: any}) => {
    console.log("db connection successfuly", db);
    
    const result = await db.execute(sql`select 1 as ok`);
    console.log(result);
}