import type { ProfileUser } from "@/src/interfaces/product-interfaces";
import { createClient } from "@/src/lib/supabase/server";

export async function getUser() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if(!user) return null;

    const { data: profileInfo, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single()
    if(error) console.log(error) 
    

    if(!user) return 

    return {
        user,
        profileUser: profileInfo as ProfileUser
    }

}
