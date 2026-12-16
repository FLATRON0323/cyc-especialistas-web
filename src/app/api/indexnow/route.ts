import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";

function isAuthorized(request: Request): boolean {
  const configuredSecret = process.env.INDEXNOW_SECRET?.trim();
  if (!configuredSecret) {
    return false;
  }

  const headerSecret = request.headers.get("x-indexnow-secret")?.trim();
  const authHeader = request.headers.get("authorization")?.trim();
  const bearerSecret = authHeader?.toLowerCase().startsWith("bearer ")
    ? authHeader.slice(7).trim()
    : undefined;

  const providedSecret = headerSecret || bearerSecret;
  if (!providedSecret) {
    return false;
  }

  const expectedBuf = Buffer.from(configuredSecret, "utf8");
  const providedBuf = Buffer.from(providedSecret, "utf8");
  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }

  return timingSafeEqual(expectedBuf, providedBuf);
}

export async function GET() {
  return NextResponse.json(
    {
      success: false,
      error: "Method Not Allowed. Use POST with valid authentication.",
    },
    {
      status: 405,
      headers: { Allow: "POST" },
    }
  );
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      { status: 401 }
    );
  }

  const host = "cycespecialistas.com";
  const key = "a8f3b92c4e1d706598c12e34fa5b67cd";
  const keyLocation = `${SITE_CONFIG.domainUrl}/${key}.txt`;

  const urlList = [
    SITE_CONFIG.domainUrl,
    `${SITE_CONFIG.domainUrl}/medellin`,
    `${SITE_CONFIG.domainUrl}/bello`,
    `${SITE_CONFIG.domainUrl}/envigado`,
    `${SITE_CONFIG.domainUrl}/itagui`,
    `${SITE_CONFIG.domainUrl}/copacabana`,
    `${SITE_CONFIG.domainUrl}/caldas`,
    `${SITE_CONFIG.domainUrl}/girardota`,
    `${SITE_CONFIG.domainUrl}/la-estrella`,
    `${SITE_CONFIG.domainUrl}/sabaneta`,
    `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-kyocera-medellin`,
    `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-ricoh-medellin`,
    `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-samsung-medellin`,
    `${SITE_CONFIG.domainUrl}/servicio-tecnico-impresoras-lexmark-medellin`,
    `${SITE_CONFIG.domainUrl}/reset-almohadillas-epson`,
    `${SITE_CONFIG.domainUrl}/destape-cabezales-impresoras`,
    `${SITE_CONFIG.domainUrl}/impresora-no-imprime-color`,
    `${SITE_CONFIG.domainUrl}/impresora-no-reconoce-cartucho-tinta`,
    `${SITE_CONFIG.domainUrl}/impresora-laser-imprime-manchas-rayas`,
    `${SITE_CONFIG.domainUrl}/servicios-web`,
  ];

  try {
    const response = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host,
        key,
        keyLocation,
        urlList,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          status: response.status,
          error: "IndexNow upstream rejected the submission",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      status: response.status,
      message: "IndexNow notification sent to Bing, Yandex and AI engines successfully",
      urls: urlList,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: String(error),
    }, { status: 500 });
  }
}
