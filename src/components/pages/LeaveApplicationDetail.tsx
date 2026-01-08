import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ChevronLeft, ChevronRight, Printer, MoreHorizontal, Bell, Link, Paperclip, Tag, Share2, Heart, MessageSquare, Plus, FileText, RefreshCw } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function LeaveApplicationDetail() {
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
                        <span className="font-medium text-gray-900">HR-LAP-2025-00001</span>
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

            <div className="flex-1 flex">
                {/* Left Sidebar */}
                <div className="w-[240px] bg-[#F6F7FA] p-5 border-r border-gray-200 space-y-6">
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

                    <div className="text-[11px] text-gray-400 space-y-1">
                        <p>You last edited this · 1 minute ago</p>
                        <p>You created this · 1 minute ago</p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col">
                    {/* Title Bar */}
                    <div className="px-6 py-5 flex items-center justify-between border-b border-gray-200 bg-white">
                        <div className="flex items-center gap-3">
                            <h1 className="text-[22px] font-bold text-gray-900">Rahul K Sharma</h1>
                            <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-100 font-normal border-orange-200">Open</Badge>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 border border-gray-200 bg-white rounded-md"><ChevronLeft className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-400 border border-gray-200 bg-white rounded-md"><ChevronRight className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><RefreshCw className="h-4 w-4" /></Button>
                            <Button variant="outline" className="h-7 text-[12px] bg-white border-gray-200 text-gray-700 shadow-sm font-normal gap-1 hover:bg-gray-50">
                                <FileText className="h-3 w-3" /> Full Page
                            </Button>
                            <Button variant="outline" className="h-7 text-[12px] bg-white border-gray-200 text-gray-700 shadow-sm font-normal gap-1 hover:bg-gray-50">
                                <Printer className="h-3 w-3" /> PDF
                            </Button>
                            <Button variant="outline" className="h-7 text-[12px] bg-white border-gray-200 text-gray-700 shadow-sm font-normal gap-1 hover:bg-gray-50">
                                <Printer className="h-3 w-3" /> Print
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><MoreHorizontal className="h-4 w-4" /></Button>
                            <Button className="h-7 bg-black hover:bg-gray-800 text-white text-[12px] rounded-md shadow-sm px-4">
                                Submit
                            </Button>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="px-6 py-3 bg-white border-b border-gray-200 flex items-center gap-6">
                        <button className="text-[13px] text-gray-600 hover:text-gray-900 pb-1 border-b-2 border-transparent">
                            Connections
                        </button>
                        <button className="text-[13px] text-gray-600 hover:text-gray-900 pb-1 border-b-2 border-transparent">
                            Reports
                        </button>
                        <button className="text-[13px] text-gray-600 hover:text-gray-900 pb-1 border-b-2 border-transparent">
                            Employee Leave Balance
                        </button>
                        <button className="text-[13px] text-gray-600 hover:text-gray-900 pb-1 border-b-2 border-transparent">
                            Allocated Leaves
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-6 overflow-auto">
                        <div className="max-w-[900px] mx-auto">
                            {/* Print Preview Card */}
                            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
                                {/* Header */}
                                <div className="text-center mb-8">
                                    <h2 className="text-[24px] font-bold text-gray-900 mb-1">Leave Application</h2>
                                    <p className="text-[13px] text-gray-500">HR-LAP-2025-00001</p>
                                </div>

                                <div className="flex justify-end mb-6">
                                    <Badge className="bg-gray-100 text-gray-700 hover:bg-gray-100 font-normal text-[12px] px-3 py-1">
                                        DRAFT
                                    </Badge>
                                </div>

                                {/* Details Grid */}
                                <div className="space-y-6">
                                    <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Employee</div>
                                            <div className="text-[13px] text-gray-900">HR-EMP-00001</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Leave Type</div>
                                            <div className="text-[13px] text-gray-900">Leave Without Pay</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Employee Name</div>
                                            <div className="text-[13px] text-gray-900">Rahul K Sharma</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Company</div>
                                            <div className="text-[13px] text-gray-900">Maulik</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">From Date</div>
                                            <div className="text-[13px] text-gray-900">12-03-2025</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Department</div>
                                            <div className="text-[13px] text-gray-900">Dispatch</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">To Date</div>
                                            <div className="text-[13px] text-gray-900">12-06-2025</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Leave Balance Before Application</div>
                                            <div className="text-[13px] text-gray-900">0</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Total Leave Days</div>
                                            <div className="text-[13px] text-gray-900 font-medium">4</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Leave Approver</div>
                                            <div className="text-[13px] text-gray-900">maulik.acharya@gmail.in</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Leave Approver Name</div>
                                            <div className="text-[13px] text-gray-900">Yes</div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Posting Date</div>
                                            <div className="text-[13px] text-gray-900">12-19-2025</div>
                                        </div>
                                        <div className="col-span-2">
                                            <div className="text-[11px] text-gray-500 mb-1">Reason</div>
                                            <div className="text-[13px] text-gray-900"></div>
                                        </div>
                                        <div>
                                            <div className="text-[11px] text-gray-500 mb-1">Status</div>
                                            <div className="text-[13px] text-gray-900">Open</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Connections Section */}
                            <div className="mt-6 bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                                <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Connections</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[13px] text-gray-600">Attendance</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[13px] text-gray-600">Reports</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[13px] text-gray-600">Employee Leave Balance</span>
                                    </div>
                                </div>
                            </div>

                            {/* Dates & Reason Section */}
                            <div className="mt-6 bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                                <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Dates & Reason</h3>
                                <div className="grid grid-cols-2 gap-x-12 gap-y-4">
                                    <div>
                                        <div className="text-[11px] text-gray-500 mb-1">From Date</div>
                                        <div className="text-[13px] text-gray-900">12-03-2025</div>
                                    </div>
                                    <div>
                                        <div className="text-[11px] text-gray-500 mb-1">Reason</div>
                                        <div className="text-[13px] text-gray-900"></div>
                                    </div>
                                    <div>
                                        <div className="text-[11px] text-gray-500 mb-1">To Date</div>
                                        <div className="text-[13px] text-gray-900">12-06-2025</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
