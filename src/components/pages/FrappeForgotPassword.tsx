import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Mail } from "lucide-react"

export function FrappeForgotPassword() {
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
                    <h1 className="text-[19px] font-semibold text-gray-900 tracking-tight">Forgot Password</h1>
                </div>

                <Card className="w-full max-w-[380px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-transparent bg-white rounded-xl">
                    <CardContent className="p-7 space-y-5">
                        <div className="space-y-4">
                            <div className="relative group">
                                <Mail className="absolute left-3.5 top-2.5 h-[18px] w-[18px] text-gray-400 group-focus-within:text-gray-600 transition-colors" />
                                <Input
                                    placeholder="Email Address"
                                    className="pl-10 h-10 bg-gray-50 border-transparent transition-all duration-200 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-gray-900/10 focus-visible:border-gray-200 placeholder:text-gray-400 text-[13px]"
                                />
                            </div>

                            <Button className="w-full h-9 bg-[#1F1F1F] hover:bg-black text-white text-[13px] font-medium rounded-md shadow-sm transition-all">
                                Reset Password
                            </Button>

                            <div className="flex justify-center pt-2">
                                <a href="#" className="text-[13px] text-gray-600 hover:text-gray-900 transition-colors">
                                    Back to Login
                                </a>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
