import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

interface NetworkContext {
  networkLayer: "core" | "partner" | "edge";
  trustScore: number;
  alignmentScore: number;
  origin: string;
}

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return NextResponse.json(
      {
        error:
          "Access Denied. Anonymous public requests are held at the unverified edge perimeter.",
      },
      { status: 401 },
    );
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET!) as NetworkContext;

    // De universele wet: Toegang is altijd gelimiteerd door de laagste parameter
    const allowedAccess = Math.min(decoded.trustScore, decoded.alignmentScore);

    // DYNAMIC DATA PERIMETER FILTER (Globale data-isolatie)

    // Niveau 1: Core Systeem Gegevens (Trust & Alignment > 90)
    if (decoded.networkLayer === "core" && allowedAccess >= 90) {
      return NextResponse.json({
        gatewayZone: "CORE_SYSTEM_ZONE",
        authenticatedOrigin: decoded.origin,
        status: "Full Authorization",
        data: {
          internalConfig: "Write access granted. System parameters stable.",
        },
      });
    }

    // Niveau 2: Geverifieerde Partner Gegevens (Trust & Alignment > 75)
    if (decoded.networkLayer === "partner" && allowedAccess >= 75) {
      return NextResponse.json({
        gatewayZone: "VERIFIED_PARTNER_ZONE",
        authenticatedOrigin: decoded.origin,
        status: "Read/Write Integration Access",
        data: {
          sharedResources:
            "Integration telemetry active. Limited endpoints available.",
        },
      });
    }

    // Niveau 3: Publieke Edge (Alles wat daaronder valt)
    return NextResponse.json(
      {
        gatewayZone: "UNVERIFIED_EDGE_PERIMETER",
        error:
          "Forbidden. Cryptographic attributes insufficient to elevate data stream visibility.",
      },
      { status: 403 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Cryptographic signature validation failed." },
      { status: 401 },
    );
  }
}
