import Link from "next/link";
import React from "react";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  title: string;
  pages: string[];
  description?: string;
}

const Breadcrumb = ({ title, pages, description }: BreadcrumbProps) => {
  return (
    <section className="swiss-breadcrumb" aria-label="Page header">
      <div className="swiss-breadcrumb__inner">
        <nav className="swiss-breadcrumb__trail" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {pages.map((page, key) => (
            <React.Fragment key={key}>
              <ChevronRight
                className="swiss-breadcrumb__sep size-3.5"
                strokeWidth={2}
                aria-hidden
              />
              <span
                className={
                  key === pages.length - 1 ? "swiss-breadcrumb__current" : ""
                }
              >
                {page}
              </span>
            </React.Fragment>
          ))}
        </nav>

        <h1 className="swiss-breadcrumb__title">{title}</h1>
        {description && <p className="swiss-breadcrumb__desc">{description}</p>}
      </div>
    </section>
  );
};

export default Breadcrumb;
