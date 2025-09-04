
"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-4xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and application preferences.</p>
      </header>
      
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="font-headline text-xl font-semibold">Profile</h2>
          <p className="text-sm text-muted-foreground">Update your personal information.</p>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="first-name">First Name</Label>
                                <Input id="first-name" defaultValue="Admin" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="last-name">Last Name</Label>
                                <Input id="last-name" defaultValue="User" />
                            </div>
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" defaultValue="admin@vision.com" />
                        </div>
                        <Button>Update Profile</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

      <Separator />

       <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="font-headline text-xl font-semibold">Appearance</h2>
          <p className="text-sm text-muted-foreground">Customize the look and feel of the app.</p>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardContent className="pt-6">
                    <div className="space-y-2">
                        <Label htmlFor="theme">Theme</Label>
                        <Select defaultValue="light">
                            <SelectTrigger id="theme">
                                <SelectValue placeholder="Select theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">Light</SelectItem>
                                <SelectItem value="dark">Dark</SelectItem>
                                <SelectItem value="system">System</SelectItem>
                            </SelectContent>
                        </Select>
                        <p className="text-xs text-muted-foreground">Select the theme for the dashboard.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

       <Separator />

       <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="font-headline text-xl font-semibold">Notifications</h2>
          <p className="text-sm text-muted-foreground">Configure how you receive notifications.</p>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">By Email</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="inventory-alerts" className="flex flex-col space-y-1">
                            <span>Inventory Alerts</span>
                            <span className="text-xs font-normal text-muted-foreground">When stock levels are low.</span>
                        </Label>
                        <Button variant="outline" size="sm">Toggle</Button>
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-4">
                        <Label htmlFor="daily-summary" className="flex flex-col space-y-1">
                            <span>Daily Summary</span>
                            <span className="text-xs font-normal text-muted-foreground">A summary of the day's sales and activities.</span>
                        </Label>
                         <Button variant="outline" size="sm">Toggle</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>


    </div>
  );
}
