
interface Props {
    title: string;
    subtitle?: string;
    className?: string;
}

export default function Title({ title, className, subtitle }: Props) {
  return (
    <div className={`mt-3 ${className}`}>
        <h1 className={`text-2xl font-semibold my-10`}>{title}</h1>
        {
            subtitle && (
                <h3 className="text-xl mb-5">{subtitle}</h3>
            )
        }
    </div>
  )
}
