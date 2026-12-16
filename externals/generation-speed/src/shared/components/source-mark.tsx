export function SourceMark({ domain }: { domain: string }) {
	return (
		<span
			aria-hidden="true"
			className="flex size-4 shrink-0 items-center justify-center rounded-full bg-muted text-[8px] font-semibold text-muted-foreground"
		>
			{domain.slice(0, 1).toUpperCase()}
		</span>
	);
}
