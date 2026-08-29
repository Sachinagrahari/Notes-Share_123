
import { NoteUploadForm } from "@/components/notes/NoteUploadForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UploadPage() {
  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-3xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl">Upload New Note</CardTitle>
          <CardDescription>Share your knowledge with the community. Fill in the details below to upload your note.</CardDescription>
        </CardHeader>
        <CardContent>
          <NoteUploadForm />
        </CardContent>
      </Card>
    </div>
  );
}
