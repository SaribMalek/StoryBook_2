import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Lock, Mail, Cloud, ArrowRight } from "lucide-react"

export function FrappeLogin() {
    return (
        <div className="min-h-screen bg-[#F3F3F3] flex flex-col font-sans">
            <header className="px-8 py-5">
                <span className="text-[13px] font-medium text-gray-800">Home</span>
            </header>

            <div className="flex-1 flex flex-col items-center pt-20">
                <div className="mb-8 flex flex-col items-center gap-4">
                    <div className="h-12 w-12 bg-black rounded-lg flex items-center justify-center text-white font-bold text-2xl pb-1">
                        F
                    </div>
                    <h1 className="text-[19px] font-semibold text-gray-900 tracking-tight">Login to Frappe</h1>
                </div>

                <Card className="w-full max-w-[380px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-transparent bg-white rounded-xl">
                    <CardContent className="p-7 space-y-5">
                        <div className="space-y-4">
                            <div className="relative group">
                                <Mail className="absolute left-3.5 top-2.5 h-[18px] w-[18px] text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                                <Input
                                    placeholder="jane@example.com"
                                    className="pl-10 h-10 bg-gray-50 border-transparent transition-all duration-200 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-gray-900/10 focus-visible:border-gray-200 placeholder:text-gray-400 text-[13px]"
                                />
                            </div>

                            <div className="space-y-1">
                                <div className="relative group">
                                    <Lock className="absolute left-3.5 top-2.5 h-[18px] w-[18px] text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                                    <Input
                                        type="password"
                                        placeholder="•••••"
                                        className="pl-10 pr-12 h-10 bg-gray-50 border-transparent transition-all duration-200 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-gray-900/10 focus-visible:border-gray-200 placeholder:text-gray-400 text-[13px]"
                                    />
                                    <button className="absolute right-3.5 top-[9px] text-[11px] text-gray-500 hover:text-gray-800 font-medium transition-colors">
                                        Show
                                    </button>
                                </div>
                                <div className="flex justify-end pt-1">
                                    <a href="#" className="text-[11px] text-gray-500 hover:text-gray-800 transition-colors">
                                        Forgot Password?
                                    </a>
                                </div>
                            </div>

                            <Button className="w-full h-9 bg-[#1F1F1F] hover:bg-black text-white text-[13px] font-medium rounded-md shadow-sm transition-all">
                                Login
                            </Button>
                        </div>

                        <div className="relative py-1">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-gray-100" />
                            </div>
                            <div className="relative flex justify-center text-[10px] uppercase tracking-wide font-medium">
                                <span className="bg-white px-3 text-gray-400">or</span>
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <Button variant="ghost" className="w-full h-9 bg-gray-50 hover:bg-gray-100 border border-transparent hover:border-gray-200 text-gray-600 font-normal text-[13px] justify-center transition-all">
                                <Cloud className="mr-2 h-4 w-4 text-gray-500" />
                                Login with Frappe Cloud
                            </Button>
                            <Button variant="ghost" className="w-full h-9 bg-gray-50 hover:bg-gray-100 border border-transparent hover:border-gray-200 text-gray-600 font-normal text-[13px] transition-all">
                                Login with Email Link
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
