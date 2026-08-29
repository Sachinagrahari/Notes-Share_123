
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACADEMIC_LEVELS, SUBJECTS, LANGUAGES } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud, Camera as CameraIcon } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(100),
  description: z.string().min(10, "Description must be at least 10 characters.").max(500),
  academicLevel: z.string().min(1, "Please select an academic level."),
  subject: z.string().min(1, "Please select a subject."),
  language: z.string().min(1, "Please select a language."),
  tags: z.string().min(2, "Enter at least one tag (comma-separated)."),
  file: z
    .custom<FileList>((val) => val instanceof FileList && val.length > 0, "Please select a file.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    .refine(
      (files) => ALLOWED_FILE_TYPES.includes(files?.[0]?.type),
      "Only .jpg, .png, .pdf, .docx files are allowed."
    ),
});

export function NoteUploadForm() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      tags: "",
    },
  });

  const [showCameraModal, setShowCameraModal] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Placeholder for server action
  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Form submitted:", values);
    // Here you would typically call a server action to handle file upload and data saving
    // For example: const result = await uploadNoteAction(formData);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Note Uploaded!",
      description: `"${values.title}" has been submitted for review.`,
    });
    form.reset();
    // Reset file input manually if needed
    const fileInput = document.getElementById('file-input') as HTMLInputElement | null;
    if (fileInput) {
        fileInput.value = '';
    }
  }

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (showCameraModal) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings.',
          });
        }
      };
      getCameraPermission();
    } else {
      stopCameraStream();
    }
    // Cleanup function
    return () => {
      stopCameraStream();
    };
  }, [showCameraModal, toast, stopCameraStream]);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current && hasCameraPermission) {
      setIsCapturing(true);
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "scan.png", { type: "image/png" });
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(file);
          form.setValue('file', dataTransfer.files, { shouldValidate: true });
          toast({
            title: "Image Captured!",
            description: "Scan.png has been set as the file to upload.",
          });
          setShowCameraModal(false);
        }
        setIsCapturing(false);
      }, 'image/png');
    }
  };

  const handleScanButtonClick = () => {
    // Clear existing file input if user opts for scanning
    const fileInput = document.getElementById('file-input') as HTMLInputElement | null;
    if (fileInput) {
        fileInput.value = '';
    }
    form.resetField('file'); // Clear any validation errors from file field
    setShowCameraModal(true);
  };

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Note Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Introduction to Quantum Physics" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Briefly describe your notes..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid md:grid-cols-3 gap-8">
              <FormField
              control={form.control}
              name="academicLevel"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>Academic Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                      <SelectTrigger>
                          <SelectValue placeholder="Select academic level" />
                      </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                      {ACADEMIC_LEVELS.map(level => (
                          <SelectItem key={level} value={level}>{level}</SelectItem>
                      ))}
                      </SelectContent>
                  </Select>
                  <FormMessage />
                  </FormItem>
              )}
              />
              <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                      <SelectTrigger>
                          <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                      {SUBJECTS.map(subject => (
                          <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                      ))}
                      </SelectContent>
                  </Select>
                  <FormMessage />
                  </FormItem>
              )}
              />
              <FormField
              control={form.control}
              name="language"
              render={({ field }) => (
                  <FormItem>
                  <FormLabel>Language</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                      <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                      {LANGUAGES.map(lang => (
                          <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                      ))}
                      </SelectContent>
                  </Select>
                  <FormMessage />
                  </FormItem>
              )}
              />
          </div>
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., physics, quantum, notes (comma-separated)" {...field} />
                </FormControl>
                <FormDescription>
                  Comma-separated tags to help others find your notes.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="file"
            render={({ field: { onChange, value, ...rest } }) => ( // eslint-disable-line @typescript-eslint/no-unused-vars
              <FormItem>
                <FormLabel>Upload File</FormLabel>
                <div className="flex flex-col sm:flex-row gap-2 items-center">
                    <FormControl className="flex-grow">
                        <Input 
                        id="file-input"
                        type="file" 
                        accept=".jpg,.jpeg,.png,.pdf,.docx"
                        onChange={(e) => onChange(e.target.files)} 
                        {...rest} 
                        />
                    </FormControl>
                    <Button type="button" variant="outline" onClick={handleScanButtonClick} className="w-full sm:w-auto">
                        <CameraIcon className="mr-2 h-4 w-4" /> Scan with Camera
                    </Button>
                </div>
                {form.watch('file')?.[0] && (
                  <FormDescription>
                    Selected file: {form.watch('file')?.[0]?.name}
                  </FormDescription>
                )}
                <FormDescription>
                  Supported formats: JPG, PNG, PDF, DOCX. Max file size: 5MB.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full md:w-auto" disabled={form.formState.isSubmitting || isCapturing}>
            <UploadCloud className="mr-2 h-4 w-4" /> 
            {form.formState.isSubmitting ? "Uploading..." : "Upload Note"}
          </Button>
        </form>
      </Form>

      <Dialog open={showCameraModal} onOpenChange={(isOpen) => {
          if (!isOpen) {
              stopCameraStream();
          }
          setShowCameraModal(isOpen);
        }}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>Scan Document</DialogTitle>
            <DialogDescription>
              Position your document in front of the camera and click capture.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4">
            {hasCameraPermission === null && <p>Requesting camera access...</p>}
            {hasCameraPermission === false && (
              <Alert variant="destructive">
                <AlertTitle>Camera Access Denied</AlertTitle>
                <AlertDescription>
                  Please enable camera permissions in your browser settings to use this feature.
                  You might need to refresh the page after granting permissions.
                </AlertDescription>
              </Alert>
            )}
            {hasCameraPermission === true && (
              <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCameraModal(false)} disabled={isCapturing}>
              Cancel
            </Button>
            <Button onClick={handleCapture} disabled={!hasCameraPermission || isCapturing}>
              {isCapturing ? "Capturing..." : "Capture Photo"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
