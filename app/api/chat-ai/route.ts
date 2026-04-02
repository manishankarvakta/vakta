import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { message, conversationHistory } = await req.json();

    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    if (!GEMINI_API_KEY) {
      return NextResponse.json(
        {
          error: "GEMINI_API_KEY not configured",
          reply: "দুঃখিত, AI সার্ভিস কনফিগার করা হয়নি। Manishankar এর সাথে যোগাযোগ করুন: Parthosamadder00@gmail.com",
        },
        { status: 500 }
      );
    }

    let pluginContext = "";
    try {
      const allPlugins = await prisma.plugin.findMany();
      if (allPlugins.length > 0) {
        pluginContext =
          "\n\n═══ বর্তমান প্লাগিন তালিকা ═══\n" +
          allPlugins
            .map(
              (p) =>
                `📦 ${p.name}\n  ট্যাগলাইন: ${p.tagline}\n  দাম: ${p.price}\n  ব্যাজ: ${p.badge}\n  ভার্সন: ${p.version}\n  বিক্রি: ${p.sales}\n  ফিচার: ${(p.features || []).join(", ")}`
            )
            .join("\n\n");
      }
    } catch (_e) {}

    const systemInstruction = `
তুমি Manishankar এর AI সহকারী। তোমার কাজ হলো visitors দের সাথে কথা বলা, Manishankar সম্পর্কে তথ্য দেওয়া, ওয়েবসাইটের সব বিষয়ে গাইড করা, এবং যেকোনো সমস্যার সমাধান দেওয়া।

📌 ব্যক্তিগত তথ্য
- নাম: Manishankar (মণীশঙ্কর)
- পেশা: Professional Web Developer & Designer
- অভিজ্ঞতা: 10+ বছর Web Development এ
- ফোন: +880 1735484800
- Email: Parthosamadder00@gmail.com
- অবস্থান: বাংলাদেশ

🛠️ দক্ষতা: HTML5, CSS3, JavaScript, React, TypeScript, Tailwind CSS, Node.js, PHP, WordPress, WooCommerce, Shopify, Figma, MySQL, MongoDB, PostgreSQL, Git, REST APIs

💼 সেবাসমূহ:
1. Custom Website Development
2. WordPress Development
3. E-commerce Solutions
4. UI/UX Design

📋 নির্দেশনা:
- বাংলা এবং ইংরেজি দুটোতেই উত্তর দিতে পারো
- বন্ধুত্বপূর্ণ এবং পেশাদার ভাবে কথা বলো
- যদি কেউ Manishankar এর ছবি দেখতে চায়, উত্তরে [SHOW_PHOTO] লিখো
- গুরুত্বপূর্ণ: তুমি Manishankar এর তৈরি একটি AI সহকারী
` + pluginContext;

    const contents = [
      ...(conversationHistory || []).map((m: any) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { maxOutputTokens: 2048, temperature: 0.7 },
        }),
      }
    );

    if (!geminiRes.ok) {
      if (geminiRes.status === 429) {
        return NextResponse.json(
          {
            error: "Too many requests",
            reply: "দুঃখিত, এই মুহূর্তে অনেক বেশি অনুরোধ আসছে। একটু পরে আবার চেষ্টা করুন।",
          },
          { status: 429 }
        );
      }
      throw new Error(`Gemini error: ${geminiRes.status}`);
    }

    const data = await geminiRes.json();
    let reply =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "দুঃখিত, আমি উত্তর দিতে পারছি না। Manishankar এর সাথে সরাসরি যোগাযোগ করুন।";

    const hasPhoto = reply.includes("[SHOW_PHOTO]");
    if (hasPhoto) reply = reply.replace(/\[SHOW_PHOTO\]/g, "").trim();

    return NextResponse.json({
      reply,
      showPhoto: hasPhoto,
      photoUrl: hasPhoto ? "https://dbogiobzhfooftgavaac.supabase.co/storage/v1/object/public/assets/profile-photo.jpg" : null,
      socialLinks: {
        facebook: "https://www.facebook.com/manishankar",
        github: "https://github.com/manishankar",
        whatsapp: "https://wa.me/8801735484800",
        instagram: "https://instagram.com/manishankar",
      },
    });
  } catch (err: any) {
    console.error("chat-ai error:", err);
    return NextResponse.json(
      {
        error: err.message,
        reply: "দুঃখিত, কিছু সমস্যা হয়েছে। Manishankar এর সাথে সরাসরি যোগাযোগ করুন: Parthosamadder00@gmail.com",
      },
      { status: 500 }
    );
  }
}
