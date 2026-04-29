import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { updateProfileSettings } from "@/app/actions/settings"

export default async function SettingsPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single()

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Account Settings</h1>
        <p className="text-zinc-400">Manage your profile and authentication preferences.</p>
      </div>

      <div className="space-y-6">
        
        {/* Profile Card */}
        <div className="p-6 rounded-2xl border border-white/10 bg-zinc-950">
          <h2 className="text-lg font-semibold text-white mb-6">Personal Information</h2>
          <form action={updateProfileSettings} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400" htmlFor="fullName">Full Name</label>
                <input 
                  type="text" 
                  id="fullName"
                  name="fullName"
                  defaultValue={profile?.full_name || ""} 
                  required
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Email Address</label>
                <input 
                  type="email" 
                  defaultValue={user.email} 
                  disabled
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 opacity-70 cursor-not-allowed"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400" htmlFor="companyName">Company Name</label>
              <input 
                type="text" 
                id="companyName"
                name="companyName"
                defaultValue={profile?.company_name || ""} 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
              />
            </div>
            
            <div className="pt-4 flex justify-end">
              <button 
                type="submit"
                className="px-6 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

        {/* Security */}
        <div className="p-6 rounded-2xl border border-red-500/20 bg-zinc-950">
          <h2 className="text-lg font-semibold text-red-500 mb-2">Danger Zone</h2>
          <p className="text-sm text-zinc-400 mb-6 flex-1">
            Permanently delete your account and all associated data. This action cannot be reversed.
          </p>
          <button className="px-4 py-2 rounded-lg bg-red-500/10 text-red-500 font-medium text-sm border border-red-500/20 hover:bg-red-500/20 transition-colors">
            Delete Account
          </button>
        </div>

      </div>
    </div>
  )
}
