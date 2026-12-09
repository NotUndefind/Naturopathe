export default function SectionHeading({ id, children, className = "" }) {
	return (
		<h2 id={id} className={`text-4xl md:text-5xl ${className}`}>
			{children}
		</h2>
	);
}
