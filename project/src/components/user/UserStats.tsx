
import type { User } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, Download, Bookmark, BarChart3 } from "lucide-react";

interface UserStatsProps {
  user: User;
}

export function UserStats({ user }: UserStatsProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <BarChart3 className="mr-2 h-5 w-5 text-primary" />
          Activity Stats
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-muted/50 rounded-lg">
            <UploadCloud className="mx-auto h-8 w-8 text-primary mb-2" />
            <p className="text-2xl font-bold">{user.uploadedNotes.length}</p>
            <p className="text-sm text-muted-foreground">Notes Uploaded</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <Download className="mx-auto h-8 w-8 text-primary mb-2" />
            <p className="text-2xl font-bold">{user.downloadHistory.length}</p>
            <p className="text-sm text-muted-foreground">Notes Downloaded</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg">
            <Bookmark className="mx-auto h-8 w-8 text-primary mb-2" />
            <p className="text-2xl font-bold">{user.savedNotes.length}</p>
            <p className="text-sm text-muted-foreground">Notes Saved</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
