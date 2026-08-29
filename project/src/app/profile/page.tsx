
"use client";

import { useState, useEffect } from "react";
import type { User, Note } from "@/lib/types";
import { UserProfileDisplay } from "@/components/user/UserProfileDisplay";
import { UserStats } from "@/components/user/UserStats";
import { NoteCard } from "@/components/notes/NoteCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { EditProfileModal } from "@/components/user/EditProfileModal"; // Added import
import { Card, CardHeader, CardContent } from "@/components/ui/card"; // Ensured Card imports are here

const mockUser: User = {
  id: "user123",
  name: "Alice Wonderland",
  email: "alice@example.com",
  avatarUrl: "https://placehold.co/100x100.png",
  uploadedNotes: ["noteA", "noteB"],
  savedNotes: ["noteX", "noteY"],
  downloadHistory: [{ noteId: "noteZ", downloadDate: "2023-01-01" }],
};

const mockUploadedNotes: Note[] = [
  { 
    id: "noteA", title: "My Uploaded Note 1", description: "This is a note I uploaded.", 
    tags: ["personal", "upload"], academicLevel: "Undergraduate", subject: "Other", language: "English",
    fileType: "PDF", uploader: "Alice Wonderland", uploadDate: "2023-06-01", downloads: 10, rating: 4.0, fileUrl: "#",
    previewUrl: "https://placehold.co/600x400.png"
  },
  { 
    id: "noteB", title: "My Uploaded Note 2", description: "Another note I uploaded.",
    tags: ["work", "project"], academicLevel: "Professional", subject: "Computer Science", language: "English",
    fileType: "DOCX", uploader: "Alice Wonderland", uploadDate: "2023-07-15", downloads: 5, rating: 4.2, fileUrl: "#",
  },
];

const mockSavedNotesFromProfile: Note[] = [
   { 
    id: "noteX", title: "Saved Note Example", description: "A note I found useful and saved.", 
    tags: ["research", "important"], academicLevel: "Postgraduate", subject: "Science", language: "English",
    fileType: "PDF", uploader: "Bob The Builder", uploadDate: "2022-12-01", downloads: 150, rating: 4.7, fileUrl: "#",
    previewUrl: "https://placehold.co/600x400.png"
  },
];


export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [uploadedNotes, setUploadedNotes] = useState<Note[]>([]);
  const [savedNotes, setSavedNotesList] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setTimeout(() => {
      setUser(mockUser);
      setUploadedNotes(mockUploadedNotes);
      setSavedNotesList(mockSavedNotesFromProfile);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSaveToLibrary = (noteId: string) => {
    console.log("Save/Remove from library (profile context):", noteId);
    toast({
      title: "Library Updated",
      description: `Note (ID: ${noteId}) status changed in library.`,
    });
  };

  const handleOpenEditModal = () => {
    setIsEditModalOpen(true);
  };

  const handleUpdateAvatar = (newAvatarUrl: string) => {
    if (user) {
      setUser(prevUser => prevUser ? { ...prevUser, avatarUrl: newAvatarUrl } : null);
      // In a real app, you would also update mockUser or persist this change to a backend
      mockUser.avatarUrl = newAvatarUrl; 
      toast({
        title: "Avatar Updated",
        description: "Your profile picture has been changed.",
      });
    }
    setIsEditModalOpen(false);
  };
  
  if (isLoading || !user) {
    return (
      <div className="space-y-8">
        <Card>
          <CardHeader className="flex flex-col items-center sm:flex-row gap-4">
            <Skeleton className="h-24 w-24 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-5 w-64" />
            </div>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader><Skeleton className="h-6 w-32" /></CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
            <Skeleton className="h-24 rounded-lg" />
          </CardContent>
        </Card>
        <Skeleton className="h-10 w-48" /> 
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <UserProfileDisplay user={user} onEditProfile={handleOpenEditModal} />
      <UserStats user={user} />

      <Tabs defaultValue="uploaded" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-1/2">
          <TabsTrigger value="uploaded">My Uploads ({uploadedNotes.length})</TabsTrigger>
          <TabsTrigger value="saved">My Saved Notes ({savedNotes.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="uploaded" className="mt-6">
          {uploadedNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uploadedNotes.map(note => <NoteCard key={note.id} note={note} onSaveToLibrary={handleSaveToLibrary} />)}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">You haven't uploaded any notes yet.</p>
          )}
        </TabsContent>
        <TabsContent value="saved" className="mt-6">
          {savedNotes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedNotes.map(note => <NoteCard key={note.id} note={note} onSaveToLibrary={handleSaveToLibrary} />)}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">You haven't saved any notes to your library yet.</p>
          )}
        </TabsContent>
      </Tabs>

      {user && (
        <EditProfileModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          currentAvatarUrl={user.avatarUrl || ""}
          onSaveAvatar={handleUpdateAvatar}
        />
      )}
    </div>
  );
}
