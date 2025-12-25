import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Cloud } from "lucide-react"

export function FrappeCloudLogin() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center pt-[15vh] font-sans p-4">
            <div className="w-full max-w-[360px] space-y-8">
                <div className="space-y-4">
                    <div className="h-11 w-11 bg-[#3B82F6] rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                        <Cloud className="h-[22px] w-[22px]" strokeWidth={2.5} />
                    </div>
                    <h1 className="text-[22px] font-bold tracking-tight text-[#1F1F1F] leading-tight">
                        Log in to your site on Frappe Cloud
                    </h1>
                    <p className="text-[15px] text-gray-500 leading-snug">
                        Enter your email to access your site
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-500 text-[11px] uppercase font-bold tracking-wider">Email</Label>
                        <Input
                            id="email"
                            placeholder="johndoe@gmail.com"
                            className="h-10 rounded-md border-gray-300 focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-0 focus-visible:border-transparent placeholder:text-gray-400"
                        />
                    </div>

                    <div className="space-y-3">
                        <Button disabled className="w-full h-10 bg-[#F3F4F6] text-gray-400 hover:bg-[#F3F4F6] disabled:opacity-100 shadow-none border-0 font-medium">
                            Submit
                        </Button>
                        <p className="text-[13px] text-red-500 font-medium">
                            This method is disabled
                        </p>
                    </div>

                    <div className="pt-8 text-[13px] text-gray-500">
                        Manage your sites? <a href="#" className="underline decoration-gray-300 underline-offset-4 hover:text-gray-800 hover:decoration-gray-400 transition-all">Go to Frappe Cloud dashboard</a>
                    </div>
                </div>
            </div>
        </div>
    )
}
