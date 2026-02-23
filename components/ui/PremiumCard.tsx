import { cn } from "@/lib/utils";
import Image from "next/image";
import { MoveRight } from "lucide-react";

interface PremiumCardProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    description: string;
    image: string;
    href?: string;
    children?: React.ReactNode;
}

export function PremiumCard({
    title,
    description,
    image,
    href,
    className,
    children,
    ...props
}: PremiumCardProps) {
    return (
        <div
            className={cn(
                "group relative overflow-hidden rounded-3xl border border-white/10 bg-surface-950/40 backdrop-blur-md transition-all duration-500 hover:border-primary-500/30 hover:bg-surface-900/60 hover:shadow-[0_0_30px_rgba(198,141,58,0.15)] hover:-translate-y-1",
                className
            )}
            {...props}
        >
            {/* Image Container */}
            <div className="relative h-64 w-full overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-transparent to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="relative p-6 md:p-8">
                <h3 className="mb-3 font-serif text-2xl text-white group-hover:text-primary-200 transition-colors">
                    {title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-surface-300 md:text-base">
                    {description}
                </p>

                {children}

                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-400 opacity-80 transition-all group-hover:gap-3 group-hover:text-primary-300 group-hover:opacity-100">
                    <span>Explore Details</span>
                    <MoveRight className="h-4 w-4" />
                </div>
            </div>

            {/* Border Gradient Overlay */}
            <div className="absolute inset-0 rounded-3xl border border-white/5 pointer-events-none" />
        </div>
    );
}
