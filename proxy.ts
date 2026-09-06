// proxy.ts — pixelheld Template-Repo
// Next 16 erkennt proxy.ts als Middleware-Datei; der Export-Name lautet `proxy`.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if ((process.env.PIXELHELD_EDIT_MODE ?? process.env.PIXELMEISTER_EDIT_MODE) !== "1") return NextResponse.next();

  const expected = (process.env.PIXELHELD_PREVIEW_TOKEN ?? process.env.PIXELMEISTER_PREVIEW_TOKEN);
  if (!expected) return new NextResponse("Editiermodus falsch konfiguriert", { status: 500 });

  const queryToken = request.nextUrl.searchParams.get("pm_token");
  if (queryToken === expected) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("pm_token");
    const response = NextResponse.redirect(url);
    response.cookies.set("pm_token", expected, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/",
      partitioned: true,
    });
    return response;
  }

  if (request.cookies.get("pm_token")?.value === expected) return NextResponse.next();

  return new NextResponse("Kein Zugriff", { status: 403 });
}

export const config = {
  matcher: ["/((?!_next/|favicon.ico).*)"],
};
