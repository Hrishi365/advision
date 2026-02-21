import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-sm font-medium tracking-wide">
            &copy; {new Date().getFullYear()} AM Communication. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
