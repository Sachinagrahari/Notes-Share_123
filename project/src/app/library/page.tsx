
"use client";

import { useState, useEffect } from "react";
import type { Note } from "@/lib/types";
import { NoteCard } from "@/components/notes/NoteCard";
import { useToast } from "@/hooks/use-toast";
import { Bookmark, Library as LibraryIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

// Assume these are notes saved by the user
const mockSavedNotes: Note[] = [
  {
    id: "1",
    title: "Introduction to Calculus (Saved)",
    description: "Comprehensive notes covering the basics of calculus, including limits, derivatives, and integrals. Suitable for early undergraduate students.",
    tags: ["calculus", "math", "undergraduate"],
    academicLevel: "Undergraduate",
    subject: "Mathematics",
    language: "English",
    fileType: "PDF",
    uploader: "John Doe",
    uploadDate: "2023-01-15T10:00:00Z",
    downloads: 1200,
    rating: 4.5,
    previewUrl: "https://placehold.co/600x400.png",
    fileUrl: "#",
  },
  {
    id: "3",
    title: "Python Programming Basics (Saved)",
    description: "A beginner-friendly guide to Python programming, covering fundamental concepts, syntax, and basic data structures. Ideal for new coders.",
    tags: ["python", "programming", "cs", "beginner"],
    academicLevel: "Professional",
    subject: "Computer Science",
    language: "English",
    fileType: "PDF",
    uploader: "Alex Lee",
    uploadDate: "2023-05-10T09:15:00Z",
    downloads: 2500,
    rating: 4.8,
    fileUrl: "#",
  },
];

export default function LibraryPage() {
  const [savedNotes, setSavedNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API call to fetch saved notes
    setTimeout(() => {
      setSavedNotes(mockSavedNotes);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleRemoveFromLibrary = (noteId: string) => {
    // In a real app, this would update the backend
    setSavedNotes(prevNotes => prevNotes.filter(note => note.id !== noteId));
    toast({
      title: "Note Removed",
      description: `Note (ID: ${noteId}) has been removed from your library.`,
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold flex items-center">
          <LibraryIcon className="mr-3 h-8 w-8 text-primary" /> My Library
        </h1>
        <p className="text-muted-foreground">{savedNotes.length} notes saved</p>
      </div>

      {isLoading ? (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(2)].map((_, index) => (
            <Card key={index}>
              <CardHeader>
                <Skeleton className="h-40 w-full" />
                <Skeleton className="h-6 w-3/4 mt-4" />
                <Skeleton className="h-4 w-1/2 mt-2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-2/3 mt-2" />
              </CardContent>
              <CardFooter className="border-t pt-4">
                <Skeleton className="h-8 w-24" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : savedNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedNotes.map((note) => (
            <NoteCard 
              key={note.id} 
              note={note} 
              // For library, the action might be "Remove from Library"
              // This is simplified; NoteCard expects onSaveToLibrary
              // A more robust solution would involve different actions or a wrapper
              onSaveToLibrary={() => handleRemoveFromLibrary(note.id)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-muted-foreground/30 rounded-lg">
          <Bookmark className="mx-auto h-12 w-12 text-muted-foreground" />
          <h2 className="mt-4 text-xl font-semibold text-muted-foreground">Your Library is Empty</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Save notes you find interesting to access them quickly here.
          </p>
        </div>
      )}
    </div>
  );
}
