import { Mail, Facebook, Twitter } from "lucide-react";
import Link from "next/link";

const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M6.791 14.542c.04.282.266.608.266.608s.182.731.284.975c.142.344.41.6.763.662.062.009.125.015.187.015.25 0 .493-.09.682-.263.22-.204 2.02-1.854 2.02-1.854.344-.312.237-.468.125-.812-.04-.124-.237-.937-.237-.937s-.094-.374.218-.687c.313-.312.875-.562 1.25-.562.294 0 1.188.16 1.188 1.133 0 .74-.294 1.83-1.044 2.85-.18.24-.132.502.108.708.239.207.545.242.793.103.89-.503 2.037-2.313 2.037-4.14 0-2.45-1.768-4.22-4.825-4.22-3.32 0-5.613 2.47-5.613 5.052 0 .94.39 1.94.922 2.37.078.06.18.083.278.065.17-.03.26-.204.22-.377-.03-.133-.19-.77-.24-.96-.06-.23.05-.44.27-.52.54-.19 1.13-.88 1.13-1.5 0-1.02-.93-1.88-2.15-1.88-1.55 0-2.65 1.1-2.65 2.5 0 .78.33 1.48.78 1.84.09.07.13.18.1.29-.04.14-.14.54-.18.68-.05.17-.18.2-.3.12-1.06-.69-1.53-2.03-1.53-3.28 0-2.92 2.59-6.23 6.9-6.23 3.73 0 6.27 2.65 6.27 5.75 0 3.75-2.29 6.6-5.45 6.6-1.03 0-2.01-.52-2.34-1.12 0 0-.5 1.95-.62 2.38-.2.7-.8 1.41-1.2 1.8-1.29 1.2-2.12.33-2.12.33s-1.4-6.42-1.7-7.85c-.06-.27.1-.55.37-.62.33-.09.66.07.75.36z"/>
    </svg>
);


export default function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex h-auto md:h-12 items-center justify-center md:justify-between flex-wrap gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Facebook" className="hover:opacity-80 transition-opacity"><Facebook className="h-5 w-5" /></Link>
          <Link href="#" aria-label="Twitter" className="hover:opacity-80 transition-opacity"><Twitter className="h-5 w-5" /></Link>
          <Link href="#" aria-label="Pinterest" className="hover:opacity-80 transition-opacity"><PinterestIcon className="h-5 w-5" /></Link>
        </div>
        <div className="flex items-center flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <a href="mailto:nasir@amcommunication.com" className="hover:underline">nasir@amcommunication.com</a>
            <span className="hidden lg:inline">,</span>
            <a href="mailto:info@amcommunication.com" className="hover:underline hidden lg:inline">info@amcommunication.com</a>
            <span className="hidden lg:inline">,</span>
            <a href="mailto:marketing@amcom.co.in" className="hover:underline hidden lg:inline">marketing@amcom.co.in</a>
          </div>
        </div>
      </div>
    </div>
  );
}
