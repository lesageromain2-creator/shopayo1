interface InfoCardProps {
  title: string;
  subtitle?: string;
  year?: string;
  className?: string;
  hover?: boolean;
}

export default function InfoCard({ title, subtitle, year, className = "", hover = false }: InfoCardProps) {
  return (
    <div
      className={`flex flex-col justify-between p-2.5 gap-0 w-[300px] md:w-[320px] min-h-[125px] md:min-h-[250px] ${hover ? "bg-accent1" : "bg-backgroundDark"} ${className}`}
    >
      <p className="font-body text-[14px] md:text-[16px] leading-[130%] tracking-[-0.02em] text-white">
        {title}
      </p>
      <div className="flex flex-col gap-0.5">
        {subtitle && (
          <p className="font-body text-[14px] md:text-[16px] leading-[130%] tracking-[-0.02em] text-white">
            {subtitle}
          </p>
        )}
        {year && (
          <p className="font-body text-[14px] md:text-[16px] leading-[130%] tracking-[-0.02em] text-white">
            {year}
          </p>
        )}
      </div>
    </div>
  );
}
