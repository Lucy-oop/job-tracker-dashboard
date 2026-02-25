import express from "express";
import cors from "cors";
import fs from "fs/promises";
import { z } from "zod";
import { error } from "console";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;
const DB_PATH = "./db.json";

const StatusEnum = z.enum(["Applied","Interview","Offer","Rejected"]);

const JobCreateSchema = z.object({
    company: z.string().min(1),
    role: z.string().min(1),
    status: StatusEnum,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    location: z.string().optional().default("Remote"),
    notes: z.string().optional().default(""),

});

const JobPatchSchema = JobCreateSchema.partial();

function makeId(){
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

async function readDB(){
    try {
       const raw = await fs.readFile(DB_PATH, "utf-8");
       const json = JSON.parse(raw);
       if(!json.jobs) json.jobs =[]; 
       return json;
    } catch {
        return {jobs: []};

    }

}

async function writeDB(db){
    await fs.writeFile(DB_PATH, JSON.stringify(db, null,2), "utf-8");

}

app.get("/health", (req,res) => res.json({ ok:true }) );

app.get("/jobs" ,async (req,res)=> {
    const db = await readDB();
    res.json(db.jobs);
});

app.post("/jobs", async (req,res) => {
    const parsed = JobCreateSchema.safeParse(req.body);
    if(!parsed.success){
      return  res.status(400).json({ error: "Validation error", details: parsed.error.flatten() });
    }
    const db = await readDB();
    const job = { id:makeId , ...parsed.data };

    db.jobs.unshift(job);
    await writeDB(db);

    res.status(201).json(job);
});

app.patch("/jobs:id",async (req,res) => {
    const parsed = JobCreateSchema.safeParse(req.body);
    if(!parsed.success) {
        return res.status(400).json({ error: "Validation error", details: parsed.error.flatten() });
    }
    const db = await readDB();
    const idx = db.jobs.findIndex((j)=> j.id === req.params.id);
    if(idx === -1)
        return res.status(404).json({ error: "Job not found" });

    db.jobs[idx] = {...db.jobs[idx], ...parsed.data };
    await writeDB(db);

    res.json(db.jobs[idx]);

});

app.delete("/jobs:id",async(req,res) => {
    const db = await readDB();
    const idx = db.jobs.findIndex((j)=> j.id === req.params.id);
    if(idx === -1)
        return res.status(404).json({ error: "Job not found" });

    db.jobs.splice(idx,1);
    await writeDB(db);

    res.status(204).send();
});
app.listen(PORT,() => {
    console.log(`API running on https://localhost:${PORT}`);
});
