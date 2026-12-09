import Container from "./common/Container";
import SectionHeading from "./common/SectionHeading";
import { contact } from "../data/contact";

export default function Contact() {
	return (
		<section id="Contact" aria-labelledby="contact-title" className="py-20 md:py-28">
			<Container className="grid gap-12 md:grid-cols-[5fr_7fr] md:gap-20">
				<div>
					<SectionHeading id="contact-title">Contact</SectionHeading>
					<p className="mt-6 max-w-[40ch] text-xl leading-relaxed">
						Pour prendre rendez-vous ou poser une question,
						appelez-moi ou écrivez-moi.
					</p>

					<dl className="mt-10 space-y-7">
						<div>
							<dt className="text-sm text-muted">Téléphone</dt>
							<dd className="mt-1">
								<a href={contact.phoneHref} className="text-2xl font-semibold tracking-wide hover:text-hover">
									{contact.phone}
								</a>
							</dd>
						</div>
						<div>
							<dt className="text-sm text-muted">Email</dt>
							<dd className="mt-1">
								<a
									href={`mailto:${contact.email}`}
									className="break-all underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-hover"
								>
									{contact.email}
								</a>
							</dd>
						</div>
						<div>
							<dt className="text-sm text-muted">Cabinet</dt>
							<dd className="mt-1">
								<address className="not-italic">
									{contact.street}
									<br />
									{contact.city}
								</address>
								<p className="mt-1 text-muted">{contact.access}</p>
							</dd>
						</div>
					</dl>
				</div>

				<iframe
					title="Plan d’accès au cabinet"
					src={contact.mapSrc}
					loading="lazy"
					referrerPolicy="no-referrer-when-downgrade"
					className="min-h-[360px] w-full rounded-[2rem] border border-line grayscale-[35%] md:min-h-full"
				/>
			</Container>
		</section>
	);
}
