export default function CourseSkeleton() {
    return (
        <div className="theme-card overflow-hidden h-full flex flex-col animate-pulse">
            {/* Image Section */}
            <div className="relative h-56 bg-border"></div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                {/* Title */}
                <div className="h-6 bg-border rounded w-3/4 mb-4"></div>

                {/* Description */}
                <div className="space-y-2 mb-6 flex-grow">
                    <div className="h-4 bg-border rounded w-full"></div>
                    <div className="h-4 bg-border rounded w-5/6"></div>
                    <div className="h-4 bg-border rounded w-4/6"></div>
                </div>

                {/* Footer */}
                <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                    <div className="h-5 bg-border rounded w-20"></div>
                    <div className="h-8 bg-border rounded w-24"></div>
                </div>
            </div>
        </div>
    );
}
