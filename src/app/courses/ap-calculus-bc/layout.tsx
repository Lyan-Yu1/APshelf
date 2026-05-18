import type { ReactNode } from "react";
import { CourseNav } from "@/components/CourseNav";

export default function CourseLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <CourseNav />
      {children}
    </>
  );
}
