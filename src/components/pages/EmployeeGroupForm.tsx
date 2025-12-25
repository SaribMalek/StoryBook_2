import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, ChevronLeft, ChevronRight, Printer, MoreHorizontal, Bell, Link, Paperclip, Tag, Share2, Heart, MessageSquare, Plus, FileText } from "lucide-react"

interface EmployeeGroupFormProps {
    isNew?: boolean
}

export function EmployeeGroupForm({ isNew = false }: EmployeeGroupFormProps) {
    return (
        <div className="flex bg-[#F6F7FA] min-h-screen font-sans flex-col">
            {/* Header */}
            <header className="h-[50px] border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded text-white flex items-center justify-center font-bold text-sm">EG</div>
                    <div className="flex items-center text-[13px] gap-2 text-gray-500">
                        <span className="hover:underline cursor-pointer">Employee Group</span>
                        <span className="text-gray-300">/</span>
                        <span className={isNew ? "font-medium" : "font-medium text-gray-900"}>{isNew ? "New Employee Group" : "GROUP B"}</span>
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
                        <h1 className="text-[22px] font-bold text-gray-900">{isNew ? "New Employee Group" : "GROUP B"}</h1>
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

                    {/* Left Sidebar Profile */}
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

                                <div className="flex items-center gap-4 text-gray-400 py-4">
                                    <div className="flex items-center gap-1 text-[12px]"><Heart className="h-4 w-4" /> 0</div>
                                    <div className="flex items-center gap-1 text-[12px]"><MessageSquare className="h-4 w-4" /> 0</div>
                                    <div className="text-[11px] font-medium text-gray-500 ml-auto">FOLLOW</div>
                                </div>

                                <div className="text-[11px] text-gray-400 space-y-1">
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
                        {/* Main Details Card */}
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                            {isNew && (
                                <div className="mb-6">
                                    <label className="text-[11px] text-gray-500 block mb-1">Name <span className="text-red-500">*</span></label>
                                    <Input className="bg-gray-50 border-transparent h-8 text-[13px] max-w-md" />
                                </div>
                            )}

                            <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Employee</h3>
                            <div className="space-y-2">
                                <label className="text-[11px] text-gray-500">Employee</label>
                                <div className="border border-gray-200 rounded-md overflow-hidden bg-gray-50/30">
                                    <table className="w-full text-left text-[12px]">
                                        <thead className="bg-gray-100/50 border-b border-gray-200 text-gray-500">
                                            <tr>
                                                <th className="w-10 p-2 text-center"><Checkbox className="h-3.5 w-3.5 border-gray-300" /></th>
                                                <th className="p-2 font-normal w-12">No.</th>
                                                <th className="p-2 font-normal">Employee</th>
                                                <th className="p-2 font-normal">Employee Name</th>
                                                <th className="p-2 font-normal">ERPNext User ID</th>
                                                <th className="p-2 w-8"></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td colSpan={6} className="text-center py-8">
                                                    <div className="flex flex-col items-center justify-center text-gray-400 gap-2">
                                                        <FileText className="h-8 w-8 opacity-20" />
                                                        <span className="text-[12px]">No Data</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <div className="p-2 border-t border-gray-200 bg-white">
                                        <Button variant="outline" size="sm" className="h-6 text-[11px] bg-gray-50 border-gray-200 text-gray-600">Add Row</Button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {!isNew && (
                            <>
                                {/* Comments Section */}
                                <div className="space-y-4">
                                    <h3 className="text-[16px] font-semibold text-gray-900">Comments</h3>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="bg-purple-100 text-purple-600 text-[11px]">MP</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 bg-gray-50 rounded-md border border-gray-200 p-2 text-[13px] text-gray-400">
                                            Type a reply / comment
                                        </div>
                                    </div>
                                </div>

                                {/* Activity Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-[16px] font-semibold text-gray-900">Activity</h3>
                                        <Button variant="outline" size="sm" className="h-7 text-[11px] gap-1">
                                            <Plus className="h-3 w-3" /> New Email
                                        </Button>
                                    </div>
                                    <div className="space-y-4 relative pl-4 border-l border-gray-200 ml-2">
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 bg-gray-400 rounded-full border-2 border-white"></div>
                                            <p className="text-[12px] text-gray-600">You created this · 1 minute ago</p>
                                        </div>
                                        <div className="relative">
                                            <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 bg-gray-400 rounded-full border-2 border-white"></div>
                                            <p className="text-[12px] text-gray-600">You last edited this · 1 minute ago</p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
