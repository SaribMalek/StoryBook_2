import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, ChevronLeft, ChevronRight, Printer, MoreHorizontal, Bell, Link, Paperclip, Tag, Share2, Heart, MessageSquare, Plus, ChevronDown, X } from "lucide-react"

interface LeaveApplicationFormProps {
    isNew?: boolean
}

export function LeaveApplicationForm({ isNew = false }: LeaveApplicationFormProps) {
    return (
        <div className="flex bg-[#F6F7FA] min-h-screen font-sans flex-col">
            {/* Header */}
            <header className="h-[50px] border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded text-white flex items-center justify-center font-bold text-sm">HR</div>
                    <div className="flex items-center text-[13px] gap-2 text-gray-500">
                        <span className="text-gray-300">›</span>
                        <span className="hover:underline cursor-pointer">HR</span>
                        <span className="text-gray-300">›</span>
                        <span className="hover:underline cursor-pointer">Leave Application</span>
                        <span className="text-gray-300">›</span>
                        <span className={isNew ? "font-medium" : "font-medium text-gray-900"}>{isNew ? "New Leave Application" : "HR-LAP-2025-00001"}</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-1.5 h-3.5 w-3.5 text-gray-400" />
                        <Input placeholder="Search or type a command (Ctrl + G)" className="h-7 w-[280px] bg-gray-100 border-none pl-8 text-[12px] rounded-md focus-visible:ring-1" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-7 w-7"><Bell className="h-3.5 w-3.5 text-gray-500" /></Button>
                        <div className="text-[11px] font-medium text-blue-600">Help</div>
                        <Avatar className="h-6 w-6">
                            <AvatarFallback className="bg-purple-100 text-purple-600 text-[10px]">MP</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            </header>

            <div className="flex-1 max-w-[1200px] w-full mx-auto p-5">

                {/* Title Bar */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <h1 className="text-[22px] font-bold text-gray-900">{isNew ? "New Leave Application" : "HR-LAP-2025-00001"}</h1>
                        <Badge variant={isNew ? "secondary" : "default"} className={isNew ? "bg-orange-100 text-orange-600 hover:bg-orange-100 font-normal border-orange-200" : "bg-black text-white hover:bg-gray-800 font-normal border-transparent invisible"}>
                            {isNew ? "Not Saved" : "Saved"}
                        </Badge>
                    </div>

                    <div className="flex items-center gap-2">
                        {!isNew && (
                            <>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 border border-gray-200 bg-white rounded-md"><ChevronLeft className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 border border-gray-200 bg-white rounded-md"><ChevronRight className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><Printer className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><MoreHorizontal className="h-4 w-4" /></Button>
                            </>
                        )}
                        <Button className="h-7 bg-black hover:bg-gray-800 text-white text-[12px] rounded-md shadow-sm px-4">
                            Save
                        </Button>
                    </div>
                </div>

                {/* Content Layout */}
                <div className="grid grid-cols-[240px_1fr] gap-6 items-start">

                    {/* Left Sidebar */}
                    <div className="space-y-6">
                        {!isNew ? (
                            <>
                                <div className="space-y-1">
                                    <Button variant="ghost" className="w-full justify-start text-[13px] text-gray-600 px-0 h-8 hover:bg-transparent hover:text-gray-900 gap-2">
                                        <Link className="h-3.5 w-3.5" /> Assigned To <Plus className="h-3.5 w-3.5 ml-auto text-gray-400" />
                                    </Button>
                                    <Button variant="ghost" className="w-full justify-start text-[13px] text-gray-600 px-0 h-8 hover:bg-transparent hover:text-gray-900 gap-2">
                                        <Paperclip className="h-3.5 w-3.5" /> Attachments <Plus className="h-3.5 w-3.5 ml-auto text-gray-400" />
                                    </Button>
                                    <Button variant="ghost" className="w-full justify-start text-[13px] text-gray-600 px-0 h-8 hover:bg-transparent hover:text-gray-900 gap-2">
                                        <Tag className="h-3.5 w-3.5" /> Tags <Plus className="h-3.5 w-3.5 ml-auto text-gray-400" />
                                    </Button>
                                    <Button variant="ghost" className="w-full justify-start text-[13px] text-gray-600 px-0 h-8 hover:bg-transparent hover:text-gray-900 gap-2">
                                        <Share2 className="h-3.5 w-3.5" /> Share <Plus className="h-3.5 w-3.5 ml-auto text-gray-400" />
                                    </Button>
                                </div>

                                <div className="text-[11px] text-gray-400 space-y-1 mt-6">
                                    <p>You last edited this · 1 minute ago</p>
                                    <p>You created this · 1 minute ago</p>
                                </div>
                            </>
                        ) : (
                            <div className="h-[50px]"></div>
                        )}
                    </div>

                    {/* Right Content Form */}
                    <div className="space-y-8">
                        {/* Blue Banner */}
                        {isNew && (
                            <div className="bg-blue-50/50 border border-blue-100 rounded-md py-2 px-3 flex items-center justify-between">
                                <p className="text-[12px] text-blue-600">Fill the form and save it</p>
                                <X className="h-3.5 w-3.5 text-blue-400 cursor-pointer" />
                            </div>
                        )}

                        {/* Main Details Card */}
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 space-y-8">

                            <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                                <div className="space-y-1">
                                    <label className="text-[11px] text-gray-500 block">Series <span className="text-red-500">*</span></label>
                                    <div className="relative">
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" defaultValue="HR-LAP-.YYYY.-" />
                                        <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-gray-400" />
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[11px] text-gray-500 block">Leave Type <span className="text-red-500">*</span></label>
                                    <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-[11px] text-gray-500 block">Employee <span className="text-red-500">*</span></label>
                                    <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[11px] text-gray-500 block">Company <span className="text-red-500">*</span></label>
                                    <Input className="bg-gray-50 border-transparent h-8 text-[13px]" defaultValue="Maulik" />
                                </div>
                            </div>

                            {/* Dates & Reason */}
                            <div>
                                <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Dates & Reason</h3>
                                <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                                    <div className="space-y-6">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500 block">From Date <span className="text-red-500">*</span></label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500 block">To Date <span className="text-red-500">*</span></label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Checkbox id="halfday" className="border-gray-300" />
                                            <label htmlFor="halfday" className="text-[13px] text-gray-700">Half Day</label>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500 block">Reason</label>
                                        <textarea className="flex min-h-[140px] w-full rounded-md border-transparent bg-gray-50 px-3 py-2 text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                    </div>
                                </div>
                            </div>

                            {/* Approval */}
                            <div>
                                <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Approval</h3>
                                <div className="grid grid-cols-2 gap-x-10 gap-y-6">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500 block">Leave Approver <span className="text-red-500">*</span></label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500 block">Posting Date <span className="text-red-500">*</span></label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" defaultValue="12-19-2025" />
                                    </div>

                                    <div className="space-y-1 pt-2">
                                        <div className="flex items-center gap-2">
                                            <Checkbox id="follow" className="border-gray-300 bg-black text-white" defaultChecked />
                                            <label htmlFor="follow" className="text-[13px] text-gray-800 font-medium">Follow via Email</label>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500 block">Status <span className="text-red-500">*</span></label>
                                        <div className="relative">
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" defaultValue="Open" />
                                            <ChevronDown className="absolute right-2 top-2 h-4 w-4 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 pt-2 cursor-pointer w-fit">
                                <h3 className="text-[14px] font-semibold text-gray-900">Other Details</h3>
                                <ChevronDown className="h-4 w-4 text-gray-500" />
                            </div>
                        </div>

                        {!isNew && (
                            <>
                                {/* Comments Section */}
                                <div className="space-y-4">
                                    <h3 className="text-[16px] font-semibold text-gray-900">Comments</h3>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
