const variants = {
	primary: "bg-primary text-white hover:bg-special",
	gold: "bg-accent text-primary hover:bg-white",
	ghost: "text-primary underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-hover px-0!",
};

export default function Button({ href, variant = "primary", className = "", children }) {
	return (
		<a
			href={href}
			className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-[0.95rem] font-semibold transition-colors ${variants[variant]} ${className}`}
		>
			{children}
		</a>
	);
}
