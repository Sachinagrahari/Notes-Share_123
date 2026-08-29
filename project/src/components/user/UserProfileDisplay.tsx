
import type { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Mail, Edit3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UserProfileDisplayProps {
  user: User;
  onEditProfile: () => void;
}

export function UserProfileDisplay({ user, onEditProfile }: UserProfileDisplayProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:items-start gap-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={user.avatarUrl || "https://placehold.co/100x100.png"} alt={user.name} data-ai-hint="person avatar" />
          <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-1">
          <CardTitle className="text-2xl">{user.name}</CardTitle>
          <CardDescription className="flex items-center justify-center sm:justify-start">
            <Mail className="mr-2 h-4 w-4" /> {user.email}
          </CardDescription>
           <Button variant="outline" size="sm" className="mt-2" onClick={onEditProfile}>
            <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="text-lg font-semibold mb-2">About</h3>
        <p className="text-sm text-muted-foreground">
          {/* Placeholder for user bio */}
          A passionate learner and contributor to the Notes Share community. Dedicated to sharing and discovering valuable academic resources.
        </p>
      </CardContent>
    </Card>
  );
}
