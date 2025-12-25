import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Search, Filter, RotateCw, MoreHorizontal, Menu, List, Heart, MessageSquare, AlertCircle, Zap, FileText } from "lucide-react"

export function EmployeeAdvanceList() {
    return (
        <div className="flex bg-[#F6F7FA] min-h-screen font-sans">
            {/* Sidebar - Visual approximation */}
            <div className="w-[200px] border-r border-gray-200 bg-[#F6F7FA] p-3 hidden md:block">
                <div className="space-y-4">
                    <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Filter By</div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200 shadow-sm cursor-pointer">
                            <span className="text-[13px] text-gray-600">Assigned To</span>
                            <div className="text-[10px]">:</div>
                        </div>
                        <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200 shadow-sm cursor-pointer">
                            <span className="text-[13px] text-gray-600">Created By</span>
                            <div className="text-[10px]">:</div>
                        </div>
                    </div>

                    <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mt-4">Edit Filters</div>
                    <div className="flex items-center justify-between p-2 bg-white rounded border border-gray-200 shadow-sm cursor-pointer">
                        <span className="text-[13px] text-gray-600">Tags</span>
                        <div className="text-[10px]">:</div>
                    </div>
                    <div className="text-[12px] text-gray-500 pl-1 cursor-pointer hover:text-gray-800">Show Tags</div>

                    <div className="text-[12px] text-gray-500 pl-1 cursor-pointer hover:text-gray-800 mt-4">Save Filter</div>
                    <div className="p-2 bg-gray-200/50 rounded text-[13px] text-gray-400">Filter Name</div>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="h-[50px] border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-green-500 rounded text-white flex items-center justify-center font-bold text-sm">HR</div>
                        <div className="flex items-center text-[13px] text-gray-500">
                            <span className="text-gray-300 mx-2">›</span>
                            <span className="hover:underline cursor-pointer">HR</span>
                            <span className="text-gray-300 mx-2">›</span>
                            <span className="hover:underline cursor-pointer">Employee Advance</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-1.5 h-3.5 w-3.5 text-gray-400" />
                            <Input placeholder="Search or type a command (Ctrl + G)" className="h-7 w-[280px] bg-gray-100 border-none pl-8 text-[12px] rounded-md focus-visible:ring-1" />
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-7 w-7"><span className="sr-only">Notifications</span><div className="h-3.5 w-3.5 text-gray-500">🔔</div></Button>
                            <div className="text-[11px] font-medium text-blue-600">Help</div>
                            <Avatar className="h-6 w-6">
                                <AvatarFallback className="bg-purple-100 text-purple-600 text-[10px]">MP</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                {/* Subheader */}
                <div className="px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Menu className="h-4 w-4 text-gray-500 md:hidden" />
                        <h1 className="text-[18px] font-bold text-gray-900">Employee Advance</h1>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="outline" className="h-7 text-[12px] bg-white border-gray-200 text-gray-700 shadow-sm font-normal gap-1 hover:bg-gray-50">
                            <List className="h-3 w-3" /> List View
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><RotateCw className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-gray-500"><MoreHorizontal className="h-4 w-4" /></Button>
                        <Button className="h-7 bg-black hover:bg-gray-800 text-white text-[12px] rounded-md shadow-sm px-3">
                            + Add Employee Advance
                        </Button>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="px-5 pb-3">
                    <div className="flex items-center gap-2 bg-white p-1 rounded-md border border-gray-200 shadow-sm">
                        <Input placeholder="ID" className="h-6 w-[120px] border-none bg-gray-50 text-[12px] focus-visible:ring-0" />
                        <Input placeholder="Employee Name" className="h-6 w-[120px] border-none bg-gray-50 text-[12px] focus-visible:ring-0" />
                        <div className="flex-1"></div>

                        <div className="flex items-center gap-1 border-r border-gray-200 pr-2 mr-2">
                            <Button variant="ghost" className="h-6 text-[11px] text-gray-600 bg-gray-100 hover:bg-gray-200 px-2 rounded-sm gap-1">
                                <Filter className="h-3 w-3" /> Filter <span className="text-[9px] px-1 rounded-sm">X</span>
                            </Button>
                        </div>
                        <Button variant="ghost" className="h-6 text-[11px] text-gray-600 px-2 hover:bg-gray-100 rounded-sm gap-1">
                            Last Updated On
                        </Button>
                    </div>
                </div>

                {/* Table Content - Empty State */}
                <div className="flex-1 px-5 pb-5 overflow-auto flex items-center justify-center">
                    <div className="text-center flex flex-col items-center">
                        <div className="mb-4 text-gray-200">
                            <FileText className="h-16 w-16 stroke-1" />
                        </div>
                        <h3 className="text-[16px] font-medium text-gray-900 mb-2">You haven't created a Employee Advance yet</h3>
                        <Button variant="outline" className="text-[13px]">Create your first Employee Advance</Button>
                    </div>
                </div>

                {/* Footer Pagination */}
                <div className="px-5 py-2 border-t border-gray-200 bg-white">
                    <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm" className="h-6 text-[11px] px-2 bg-gray-50 border-gray-200">20</Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[11px] px-2 text-gray-500">100</Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[11px] px-2 text-gray-500">500</Button>
                        <Button variant="ghost" size="sm" className="h-6 text-[11px] px-2 text-gray-500">2500</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
