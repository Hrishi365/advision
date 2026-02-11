import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-6">
        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} AM Communication. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
