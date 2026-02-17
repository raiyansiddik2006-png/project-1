import Link from "next/link";
import { Card, CardContent } from "./card";
import { ChevronLeft } from "lucide-react";

interface PropsType {
  title: string;
  className?: string;
}
function BreadcrumbCard({ title, className }: PropsType) {
  return (
    <Card className="py-3 mb-5 md:hidden">
      <CardContent className="px-2">
        <div className="flex justify-between gap-2  items-center">
          <div className="link">
            <Link href="/">
              <ChevronLeft size={20} />
            </Link>
          </div>

          <div className="title break-all text-base  font-normal font-sans pr-1">
            {title}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { BreadcrumbCard };
