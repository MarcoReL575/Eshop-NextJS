
import { createClient } from "@/src/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
export async function POST(req: NextRequest) {
    const supabase = await createClient();
    // Check if a user's logged in
    const {
        data: { user },
    } = await supabase.auth.getUser();
    if (user) {
        await supabase.auth.signOut();
    }
    console.log(user)
    revalidatePath("/", "layout");
    return NextResponse.redirect(new URL("/auth/login", req.url), {
        status: 302,
    });
}