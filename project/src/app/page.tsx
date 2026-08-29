
"use client";

import { useState, useEffect } from "react";
import type { Note } from "@/lib/types";
import { NoteCard } from "@/components/notes/NoteCard";
import { SearchFilters } from "@/components/notes/SearchFilters";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

const mockNotes: Note[] = [
  {
    id: "1",
    title: "Introduction to Calculus",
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
    id: "2",
    title: "World History: Ancient Civilizations",
    description: "Detailed overview of major ancient civilizations, their cultures, achievements, and impact on modern society. Includes maps and timelines.",
    tags: ["history", "ancient", "civilizations"],
    academicLevel: "High School",
    subject: "History",
    language: "English",
    fileType: "DOCX",
    uploader: "Jane Smith",
    uploadDate: "2023-03-22T14:30:00Z",
    downloads: 850,
    rating: 4.2,
    previewUrl: "https://placehold.co/600x400.png",
    fileUrl: "#",
  },
  {
    id: "3",
    title: "Python Programming Basics",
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
    fileUrl: "#", // No previewUrl for this one to test fallback
  },
    {
    id: "4",
    title: "Organic Chemistry Reactions",
    description: "A summary of key organic chemistry reactions, mechanisms, and reagents. Useful for exam preparation.",
    tags: ["chemistry", "organic", "reactions", "science"],
    academicLevel: "Undergraduate",
    subject: "Science",
    language: "English",
    fileType: "PNG",
    uploader: "Dr. Chem",
    uploadDate: "2023-02-01T11:00:00Z",
    downloads: 1500,
    rating: 4.6,
    previewUrl: "https://placehold.co/600x400.png",
    fileUrl: "#",
  },
];


export default function HomePage() {
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFilteredNotes(mockNotes);
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (filters: Record<string, string>) => {
    setIsLoading(true);
    console.log("Searching with filters:", filters);
    // Simulate filtering logic
    setTimeout(() => {
      let notes = mockNotes;
      if (filters.keywords) {
        notes = notes.filter(note => 
          note.title.toLowerCase().includes(filters.keywords!.toLowerCase()) ||
          note.description.toLowerCase().includes(filters.keywords!.toLowerCase()) ||
          note.tags.some(tag => tag.toLowerCase().includes(filters.keywords!.toLowerCase()))
        );
      }
      if (filters.academicLevel) {
        notes = notes.filter(note => note.academicLevel === filters.academicLevel);
      }
      if (filters.subject) {
        notes = notes.filter(note => note.subject === filters.subject);
      }
      if (filters.fileType) {
        notes = notes.filter(note => note.fileType === filters.fileType);
      }
      // Add sorting for popularity if implemented
      setFilteredNotes(notes);
      setIsLoading(false);
      toast({ title: "Search Updated", description: `${notes.length} notes found.` });
    }, 500);
  };

  const handleClearFilters = () => {
    setIsLoading(true);
    setTimeout(() => {
      setFilteredNotes(mockNotes);
      setIsLoading(false);
      toast({ title: "Filters Cleared", description: "Showing all notes." });
    }, 500);
  };
  
  const handleSaveToLibrary = (noteId: string) => {
    console.log("Save to library:", noteId);
    toast({
      title: "Note Saved!",
      description: `Note (ID: ${noteId}) has been added to your library.`,
    });
  };

  return (
    <div className="space-y-8">
      <SearchFilters onSearch={handleSearch} onClear={handleClearFilters} />
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, index) => (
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
                <div className="mt-3 flex flex-wrap gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center border-t pt-4">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-8 w-16" />
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : filteredNotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note) => (
            <NoteCard key={note.id} note={note} onSaveToLibrary={handleSaveToLibrary} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-muted-foreground">No Notes Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search filters or check back later.</p>
        </div>
      )}
    </div>
  );
}
