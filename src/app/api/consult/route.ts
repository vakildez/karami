import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const runtime = "nodejs";

/** Convert Persian/Arabic digits to English digits */
function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

const SUBJECTS = [
  "حقوق خصوصی",
  "قراردادها و تعهدات",
  "دعاوی ملکی و حقوقی",
  "دعاوی خانوادگی",
  "مطالبات و اجرای احکام",
  "مشاوره عمومی",
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "داده ارسالی نامعتبر است." },
        { status: 400 }
      );
    }

    const name = String(body.name ?? "").trim();
    const phoneRaw = normalizeDigits(String(body.phone ?? "").trim());
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    const errors: Record<string, string> = {};

    if (name.length < 3) {
      errors.name = "نام و نام خانوادگی را کامل وارد کنید.";
    }

    const phone = phoneRaw.replace(/[\s-]/g, "").replace(/^\+98/, "0").replace(/^98/, "0");
    if (!/^09\d{9}$/.test(phone)) {
      errors.phone = "شماره موبایل معتبر نیست (مثال: ۰۹۳۹۱۸۰۶۳۵۵).";
    }

    if (!SUBJECTS.includes(subject)) {
      errors.subject = "موضوع پرونده را انتخاب کنید.";
    }

    if (message.length < 10) {
      errors.message = "شرح موضوع را کمی کامل‌تر بنویسید (حداقل ۱۰ کاراکتر).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    await db.consultRequest.create({
      data: { name, phone, subject, message },
    });

    return NextResponse.json({
      ok: true,
      message: "درخواست شما با موفقیت ثبت شد. در اولین فرصت با شما تماس گرفته می‌شود.",
    });
  } catch (error) {
    console.error("Consult request error:", error);
    return NextResponse.json(
      { ok: false, error: "خطای غیرمنتظره در ثبت درخواست. لطفاً تلفنی تماس بگیرید." },
      { status: 500 }
    );
  }
}
