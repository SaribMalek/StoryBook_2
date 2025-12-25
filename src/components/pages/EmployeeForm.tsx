import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, ChevronLeft, ChevronRight, Printer, MoreHorizontal, Bell, Link, Paperclip, Tag, Share2, Heart, MessageSquare, Plus } from "lucide-react"

interface EmployeeFormProps {
    isNew?: boolean
    activeTab?: string
}

export function EmployeeForm({ isNew = false, activeTab = "overview" }: EmployeeFormProps) {
    return (
        <div className="flex bg-[#F6F7FA] min-h-screen font-sans flex-col">
            {/* Header */}
            <header className="h-[50px] border-b border-gray-200 bg-white flex items-center justify-between px-4 sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded text-white flex items-center justify-center font-bold text-sm">E</div>
                    <div className="flex items-center text-[13px] gap-2 text-gray-500">
                        <span className="hover:underline cursor-pointer">Employee</span>
                        <span className="text-gray-300">/</span>
                        <span className={isNew ? "font-medium" : "font-medium text-gray-900"}>{isNew ? "New Employee" : "HR-EMP-00001"}</span>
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
                        <h1 className="text-[22px] font-bold text-gray-900">{isNew ? "New Employee" : "Rahul K Sharma"}</h1>
                        <Badge variant={isNew ? "secondary" : "default"} className={isNew ? "bg-orange-100 text-orange-600 hover:bg-orange-100 font-normal border-orange-200" : "bg-green-100 text-green-700 hover:bg-green-100 font-normal border-transparent"}>
                            {isNew ? "Not Saved" : "Active"}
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

                    {/* Left Sidebar Profile (Only explicit on detail view usually, but preserving structure) */}
                    <div className="space-y-6">
                        {!isNew ? (
                            <>
                                <div className="h-[200px] bg-gray-100 rounded-lg flex items-center justify-center">
                                    <span className="text-4xl text-gray-400 font-light">RK</span>
                                </div>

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
                                    <p>You last edited this · 27 minutes ago</p>
                                    <p>You created this · 27 minutes ago</p>
                                </div>
                            </>
                        ) : (
                            <div className="h-[200px] bg-gray-50 rounded-lg border border-dashed border-gray-200"></div>
                        )}
                    </div>

                    {/* Right Content Form */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm min-h-[600px]">
                        <Tabs defaultValue={activeTab} className="w-full">
                            <div className="border-b border-gray-100 px-2 overflow-x-auto">
                                <TabsList className="bg-transparent h-10 w-full justify-start p-0 gap-6">
                                    {["Overview", "Joining", "Address & Contacts", "Attendance & Leaves", "Salary", "Personal Details", "Profile", "Employee Exit"].map((tab) => (
                                        <TabsTrigger
                                            key={tab}
                                            value={tab === "Address & Contacts" ? "contacts" : tab.toLowerCase()}
                                            className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-gray-900 data-[state=active]:text-gray-900 text-gray-500 rounded-none px-0 py-2 text-[13px] font-medium"
                                        >
                                            {tab}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                            </div>

                            {/* OVERVIEW TAB */}
                            <TabsContent value="overview" className="p-6 space-y-8 mt-0">
                                {isNew && (
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Series <span className="text-red-500">*</span></label>
                                            <div className="relative">
                                                <Input defaultValue="HR-EMP-" className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                                <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">First Name <span className="text-red-500">*</span></label>
                                        <Input defaultValue={!isNew ? "Rahul" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Gender <span className="text-red-500">*</span></label>
                                        <Input defaultValue={!isNew ? "Male" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Middle Name</label>
                                        <Input defaultValue={!isNew ? "K" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Date of Birth <span className="text-red-500">*</span></label>
                                        <Input defaultValue={!isNew ? "05-11-1989" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Last Name</label>
                                        <Input defaultValue={!isNew ? "Sharma" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Salutation</label>
                                        <Input defaultValue={!isNew ? "Mr" : ""} className="bg-gray-50 border-transparent h-8 text-[13px] focus-visible:bg-white focus-visible:ring-1 focus-visible:ring-blue-500" />
                                    </div>
                                    {!isNew && (
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Full Name</label>
                                            <Input defaultValue="Rahul K Sharma" readOnly className="bg-gray-100 border-transparent h-8 text-[13px]" />
                                        </div>
                                    )}
                                    {!isNew && (
                                        <>
                                            <div className="space-y-1">
                                                <label className="text-[11px] text-gray-500">Date of Joining <span className="text-red-500">*</span></label>
                                                <Input defaultValue="12-03-2025" className="bg-yellow-50 border-transparent h-8 text-[13px]" />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[11px] text-gray-500">Status <span className="text-red-500">*</span></label>
                                                <Input defaultValue="Active" className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            </div>
                                        </>
                                    )}
                                    {isNew && (
                                        <>
                                            <div className="space-y-1">
                                                <label className="text-[11px] text-gray-500">Date of Joining <span className="text-red-500">*</span></label>
                                                <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[11px] text-gray-500">Status <span className="text-red-500">*</span></label>
                                                <div className="relative">
                                                    <Input defaultValue="Active" className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                                    <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="pt-2">
                                    <div className="flex items-center gap-2 mb-4">
                                        <h3 className="text-[14px] font-semibold text-gray-900">User Details</h3>
                                        <ChevronRight className="h-4 w-4 text-gray-400" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Company Details</h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Company <span className="text-red-500">*</span></label>
                                            <Input defaultValue="Maulik" className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Designation</label>
                                            <Input defaultValue={!isNew ? "Administrative Officer" : ""} className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Branch</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Department</label>
                                            <Input defaultValue={!isNew ? "Dispatch" : ""} className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Reports to</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Grade</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Employment Type</label>
                                            <Input defaultValue={!isNew ? "Full-time" : ""} className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* JOINING TAB */}
                            <TabsContent value="joining" className="p-6 space-y-6 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Job Applicant</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Confirmation Date</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Notice (days)</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Offer Date</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Contract End Date</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Date Of Retirement</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                </div>
                            </TabsContent>

                            {/* ADDRESS & CONTACTS TAB */}
                            <TabsContent value="contacts" className="p-6 space-y-8 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Mobile</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Personal Email</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Prefered Contact Email</label>
                                        <div className="relative">
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Company Email</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>

                                    <div className="col-span-1 pt-2">
                                        <div className="flex items-center gap-2">
                                            <Checkbox id="unsub" className="border-gray-300" />
                                            <label htmlFor="unsub" className="text-[13px] text-gray-700">Unsubscribed</label>
                                        </div>
                                    </div>

                                    <div className="col-span-1"></div>

                                    <div className="col-span-2">
                                        <p className="text-[11px] text-gray-400">Provide Email Address registered in company</p>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <h3 className="text-[14px] font-semibold text-gray-900">Address</h3>
                                        <ChevronRight className="h-4 w-4 text-gray-400" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Emergency Contact</h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Emergency Contact Name</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Emergency Phone</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Relation</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                    </div>
                                </div>

                            </TabsContent>

                            {/* ATTENDANCE & LEAVES TAB */}
                            <TabsContent value="attendance & leaves" className="p-6 space-y-8 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Attendance Device ID (Biometric/RF tag ID)</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Holiday List</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        {/* Spacer to match layout if needed, or just next field */}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Applicable Holiday List</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        {/* Spacer */}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Default Shift</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Approvers</h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Expense Approver</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Shift Request Approver</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Leave Approver</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* SALARY TAB */}
                            <TabsContent value="salary" className="p-6 space-y-6 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Cost to Company (CTC)</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Payroll Cost Center</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Salary Currency</label>
                                        <Input defaultValue="USD" className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        {/* Spacer */}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Salary Mode</label>
                                        <div className="relative">
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* PERSONAL DETAILS TAB */}
                            <TabsContent value="personal details" className="p-6 space-y-8 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Marital Status</label>
                                        <div className="relative">
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Blood Group</label>
                                        <div className="relative">
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                            <div className="absolute right-2 top-2 h-4 w-4 text-gray-400">▼</div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Family Background</label>
                                        <textarea className="flex min-h-[100px] w-full rounded-md border-transparent bg-gray-50 px-3 py-2 text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                        <p className="text-[11px] text-gray-500 mt-1">Here you can maintain family details like name and occupation of parent, spouse and children</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Health Details</label>
                                        <textarea className="flex min-h-[100px] w-full rounded-md border-transparent bg-gray-50 px-3 py-2 text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                        <p className="text-[11px] text-gray-500 mt-1">Here you can maintain height, weight, allergies, medical concerns etc</p>
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <h3 className="text-[14px] font-semibold text-gray-900">Health Insurance</h3>
                                        <div className="h-4 w-4 text-gray-400">▼</div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Passport Details</h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Passport Number</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Date of Issue</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Valid Upto</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Place of Issue</label>
                                            <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* PROFILE TAB */}
                            <TabsContent value="profile" className="p-6 space-y-6 mt-0">
                                <div className="space-y-4">
                                    <label className="text-[11px] text-gray-500">Bio / Cover Letter</label>
                                    <div className="border border-gray-200 rounded-md bg-white">
                                        {/* Toolbar Mock */}
                                        <div className="border-b border-gray-200 p-2 flex items-center gap-3 bg-gray-50/50 flex-wrap">
                                            <div className="flex items-center gap-1 border-r border-gray-200 pr-3">
                                                <span className="text-[12px] text-gray-600 font-medium">Normal</span>
                                                <div className="h-3 w-3 text-gray-400">▼</div>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-500">
                                                <span className="font-bold serif">B</span>
                                                <span className="italic serif">I</span>
                                                <span className="underline serif">U</span>
                                                <span className="line-through serif">S</span>
                                            </div>
                                            <div className="w-[1px] h-4 bg-gray-300"></div>
                                            <div className="flex items-center gap-2 text-gray-500 text-[12px]">
                                                <span>Align</span>
                                                <span>List</span>
                                                <span>Link</span>
                                                <span>Image</span>
                                                <span>Table</span>
                                            </div>
                                        </div>
                                        {/* Content Area */}
                                        <div className="h-[200px] p-3 text-[13px] text-gray-800">

                                        </div>
                                    </div>
                                    <p className="text-[11px] text-gray-400">Short biography for website and other publications.</p>
                                </div>

                                <div className="space-y-1 pt-2">
                                    <div className="flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
                                        <h3 className="text-[13px] font-semibold text-gray-700">Educational Qualification</h3>
                                        <div className="h-4 w-4 text-gray-400">▼</div>
                                    </div>
                                    <div className="flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
                                        <h3 className="text-[13px] font-semibold text-gray-700">Previous Work Experience</h3>
                                        <div className="h-4 w-4 text-gray-400">▼</div>
                                    </div>
                                    <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 px-2 rounded-md">
                                        <h3 className="text-[13px] font-semibold text-gray-700">History In Company</h3>
                                        <div className="h-4 w-4 text-gray-400">▼</div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* EMPLOYEE EXIT TAB */}
                            <TabsContent value="employee exit" className="p-6 space-y-8 mt-0">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Resignation Letter Date</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Exit Interview Held On</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        {/* Spacer */}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Leave Encashed?</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">Relieving Date</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[11px] text-gray-500">New Workplace</label>
                                        <Input className="bg-gray-50 border-transparent h-8 text-[13px]" />
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-[14px] font-semibold text-gray-900 mb-4">Feedback</h3>
                                    <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Reason for Leaving</label>
                                            <textarea className="flex min-h-[120px] w-full rounded-md border-transparent bg-gray-50 px-3 py-2 text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[11px] text-gray-500">Feedback</label>
                                            <textarea className="flex min-h-[120px] w-full rounded-md border-transparent bg-gray-50 px-3 py-2 text-[13px] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </div>
    )
}
