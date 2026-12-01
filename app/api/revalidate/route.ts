import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";

// Webhook de Sanity → POST https://srbrocheta.com/api/revalidate
// Projection: {_type, "slug": slug.current}   ·   Secret = SANITY_REVALIDATE_SECRET
// Cada cambio publicado en el Studio invalida los tags del documento y la
// página se regenera sin necesidad de un redeploy.
type WebhookPayload = { _type?: string; slug?: string };

export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
      true,
    );

    if (!isValidSignature) {
      return NextResponse.json({ message: "Firma inválida" }, { status: 401 });
    }

    const tags = ["global-data"];
    if (body?._type) {
      tags.push(`all-${body._type}`);
      if (body.slug) tags.push(`${body._type}-${body.slug}`);
    }
    // Next 16: el segundo argumento es obligatorio ("max" = stale-while-revalidate).
    tags.forEach((tag) => revalidateTag(tag, "max"));

    return NextResponse.json({ revalidated: true, tags });
  } catch (err) {
    return NextResponse.json(
      { message: "Error al revalidar: " + String(err) },
      { status: 500 },
    );
  }
}
