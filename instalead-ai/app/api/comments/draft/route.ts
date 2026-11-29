import {NextResponse} from 'next/server';
import OpenAI from 'openai';
export const runtime='nodejs';
export async function POST(req:Request){
  try{
    const {postDescription}=await req.json();
    if(typeof postDescription!=='string'||postDescription.trim().length<5||postDescription.length>5000)return NextResponse.json({error:'Please provide a post description between 5 and 5,000 characters.'},{status:400});
    if(!process.env.OPENAI_API_KEY)return NextResponse.json({error:'AI is not configured yet. Add OPENAI_API_KEY to your server environment.'},{status:503});
    const client=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
    const response=await client.chat.completions.create({model:'gpt-4o-mini',temperature:0.7,max_tokens:100, messages:[{role:'system',content:'Write one authentic, concise Instagram comment (under 25 words) relevant to the described post. Avoid generic spam, sales pitches, false familiarity, hashtags, and claims not supported by the description. Return only the comment.'},{role:'user',content:postDescription.trim()}]});
    return NextResponse.json({comment:response.choices[0]?.message?.content?.trim()||'Could not create a comment.'});
  }catch{return NextResponse.json({error:'Could not generate a draft. Check server configuration and try again.'},{status:500});}
}
