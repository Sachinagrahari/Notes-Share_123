
import type { Note } from "@/lib/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Bookmark, Star, User, CalendarDays, FileText, ScanLine, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

// Simple WhatsApp SVG Icon
const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="mr-2 h-4 w-4"
  >
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zm3.14 12.56c-.21.54-.72 1.03-1.48 1.18-.61.12-1.17.12-1.76-.06-.52-.15-1.12-.35-1.67-.64-.6-.31-1.14-.7-1.61-1.17-.51-.51-1.09-1.14-1.32-1.79-.18-.52-.21-1.09-.06-1.64.17-.6.62-1.08 1.13-1.41.23-.15.48-.24.72-.24.21 0 .4-.03.53-.03s.21.03.3.12c.12.12.15.28.15.33s.03.09.03.12c0 .06-.06.31-.12.42s-.12.18-.18.21c-.06.03-.12.06-.15.06s-.12.03-.18-.06c-.06-.09-.28-.31-.76-.81-.46-.48-.87-.88-1.03-1.06-.12-.15-.26-.33-.26-.54s.09-.39.24-.54c.15-.15.33-.21.51-.21.15 0 .28.03.39.06.15.03.24.06.38.31.11.21.26.45.39.71.15.28.26.5.26.61s-.06.28-.12.39c-.06.12-.12.15-.21.24-.09.09-.18.15-.21.18-.03.03-.06.06-.03.12s.21.24.45.45c.28.24.76.77 1.31 1.32.17.17.28.23.36.3.11.09.2.12.3.12s.21-.03.31-.09c.11-.06.45-.3.59-.39s.24-.12.39-.06c.15.06.94.45 1.1.51s.28.09.31.15c.03.06.03.3-.09.61z" />
  </svg>
);


interface NoteCardProps {
  note: Note;
  onSaveToLibrary: (noteId: string) => void;
}

export function NoteCard({ note, onSaveToLibrary }: NoteCardProps) {
  const isImageFile = note.fileType === 'PNG' || note.fileType === 'JPG';
  const { toast } = useToast();

  const handleShare = async () => {
    const shareData = {
      title: note.title,
      text: `Check out this note: ${note.title}`,
      url: note.fileUrl,
    };
    try {
      if (navigator.share && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        toast({ title: "Shared successfully!" });
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(note.fileUrl);
        toast({ title: "Link Copied!", description: "Note link copied to clipboard." });
      }
    } catch (err) {
      console.error("Share failed:", err);
      // Attempt to copy to clipboard as a further fallback if navigator.share fails
      try {
        await navigator.clipboard.writeText(note.fileUrl);
        toast({ title: "Link Copied!", description: "Sharing failed, link copied to clipboard." });
      } catch (copyErr) {
        toast({ variant: "destructive", title: "Share Failed", description: "Could not share or copy the link." });
      }
    }
  };

  const handleShareToWhatsApp = () => {
    const textToShare = `Check out this note: ${note.title}\n${note.fileUrl}`;
    const whatsAppUrl = `https://wa.me/?text=${encodeURIComponent(textToShare)}`;
    window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        {note.previewUrl ? (
          <div className="relative h-40 w-full">
            <Image 
              src={note.previewUrl} 
              alt={`${note.title} preview`} 
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
              data-ai-hint="document study"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-40 bg-muted rounded-t-lg" data-ai-hint="document abstract">
            <FileText className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
        <CardTitle className="mt-4 text-xl">{note.title}</CardTitle>
        <CardDescription className="flex items-center text-sm text-muted-foreground pt-1">
          <User className="w-3 h-3 mr-1.5" /> {note.uploader}
          <CalendarDays className="w-3 h-3 ml-3 mr-1.5" /> {new Date(note.uploadDate).toLocaleDateString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{note.description}</p>
        <div className="space-y-2 text-xs">
          <p><strong>Subject:</strong> {note.subject}</p>
          <p><strong>Level:</strong> {note.academicLevel}</p>
          <p><strong>Language:</strong> {note.language}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {note.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
          {note.tags.length > 3 && <Badge variant="outline">+{note.tags.length - 3} more</Badge>}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-t pt-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" asChild>
            <Link href={note.fileUrl} target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-4 w-4" />
              Download ({note.fileType})
            </Link>
          </Button>
          {isImageFile && (
            <Button variant="outline" size="sm" asChild>
              <Link href={note.fileUrl} target="_blank" rel="noopener noreferrer">
                <ScanLine className="mr-2 h-4 w-4" />
                View Scan
              </Link>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={() => onSaveToLibrary(note.id)}>
            <Bookmark className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShareToWhatsApp}>
            <WhatsAppIcon />
            WhatsApp
          </Button>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2 sm:mt-0">
          <Star className="h-4 w-4 text-yellow-500" /> {note.rating.toFixed(1)}
          <Download className="h-4 w-4" /> {note.downloads}
        </div>
      </CardFooter>
    </Card>
  );
}
