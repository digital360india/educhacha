import Airtable from "airtable";
Airtable.configure({apiKey:process.env.NEXT_PUBLIC_AIRTABLE_TOKEN });
export const base = Airtable.base("appawq76Vx6viR6uW");
export const baseRe = Airtable.base("appKZL0Y2bJKucW1k");
export const enForm = base("counsellorForm");
export const table = base("Sheet2");


