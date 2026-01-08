'use client';
import * as React from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
export const Login = () => {
  const [email, setEmail] = React.useState('jane@example.com');
  const [password, setPassword] = React.useState('•••••');
  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      <div className="h-[57px] w-full bg-white" />
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center gap-4 pt-10">
          <div className="flex size-12 items-center justify-center rounded-full bg-[#111111]">
            <span className="text-[20px] font-bold leading-[24px] text-white">F</span>
          </div>
          <h1 className="text-[20px] font-semibold leading-[24px] text-[#111111]">Login to Frappe</h1>
          <div className="ml-auto text-[14px] font-medium leading-[17px] text-black">Home</div>
        </div>
        <div className="flex justify-center pt-12 pb-16">
          <Card className="w-[420px] shadow-lg">
            <CardContent>
              <div className="flex flex-col items-center">
                <div className="h-[460px] w-full rounded-[12px] bg-white shadow-lg" />
                <div className="mt-[-420px] w-[340px]">
                  <div className="flex flex-col gap-4">
                    <div className="h-10 w-full rounded-[10px] bg-[#F2F2F2] px-4 flex items-center justify-center">
                      <button
                        type="button"
                        className="text-[14px] font-semibold leading-[17px] text-[#777777]"
                      >
                        Login With Email Link
                      </button>
                    </div>
                    <div className="h-10 w-full rounded-[10px] bg-[#F2F2F2] px-4 flex items-center justify-between">
                      <div className="text-[14px] font-semibold leading-[17px] text-[#777777]">
                        Login with Frappe Cloud
                      </div>
                      <ArrowRight className="h-[11px] w-[15px] text-[#777777]" />
                    </div>
                    <div className="flex justify-center">
                      <p className="text-[12px] font-semibold leading-[15px] text-[#999999]">or</p>
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-[11px] w-[15px] -translate-y-1/2 text-[#777777]" />
                      <Input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full border-0 bg-[#F2F2F2] pl-11 text-[14px] font-semibold leading-[17px] text-[#777777] shadow-none focus-visible:ring-0"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 h-[11px] w-[15px] -translate-y-1/2 text-[#777777]" />
                      <Input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-11 w-full border-0 bg-[#F2F2F2] pl-11 text-[14px] font-semibold leading-[17px] text-[#777777] shadow-none focus-visible:ring-0"
                      />
                    </div>
                    <div className="flex justify-end">
                      <p className="text-[12px] font-semibold leading-[15px] text-[#777777]">Forgot Password?</p>
                    </div>
                    <Button
                      type="button"
                      className="h-11 w-full bg-[#111111] text-[14px] font-bold leading-[17px] text-white shadow-md hover:bg-[#111111]"
                    >
                      Login
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
