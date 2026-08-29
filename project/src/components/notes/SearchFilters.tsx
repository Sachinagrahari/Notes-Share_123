
"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACADEMIC_LEVELS, SUBJECTS, FILE_TYPES, POPULARITY_OPTIONS } from "@/lib/constants";
import { Search, FilterX } from "lucide-react";

interface SearchFiltersProps {
  onSearch: (filters: Record<string, string>) => void;
  onClear: () => void;
  initialFilters?: Record<string, string>;
}

export function SearchFilters({ onSearch, onClear, initialFilters = {} }: SearchFiltersProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const filters: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (value) filters[key] = value as string;
    });
    onSearch(filters);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-6 bg-card rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          name="keywords"
          placeholder="Search by keywords..."
          defaultValue={initialFilters.keywords}
          className="lg:col-span-2"
        />
        <Select name="academicLevel" defaultValue={initialFilters.academicLevel}>
          <SelectTrigger>
            <SelectValue placeholder="Academic Level" />
          </SelectTrigger>
          <SelectContent>
            {ACADEMIC_LEVELS.map(level => (
              <SelectItem key={level} value={level}>{level}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select name="subject" defaultValue={initialFilters.subject}>
          <SelectTrigger>
            <SelectValue placeholder="Subject" />
          </SelectTrigger>
          <SelectContent>
            {SUBJECTS.map(subject => (
              <SelectItem key={subject} value={subject}>{subject}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select name="fileType" defaultValue={initialFilters.fileType}>
          <SelectTrigger>
            <SelectValue placeholder="File Type" />
          </SelectTrigger>
          <SelectContent>
            {FILE_TYPES.map(type => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select name="popularity" defaultValue={initialFilters.popularity}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {POPULARITY_OPTIONS.map(option => (
              <SelectItem key={option} value={option}>{option}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onClear}>
          <FilterX className="mr-2 h-4 w-4" /> Clear Filters
        </Button>
        <Button type="submit">
          <Search className="mr-2 h-4 w-4" /> Search
        </Button>
      </div>
    </form>
  );
}
