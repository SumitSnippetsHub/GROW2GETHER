import { projects } from "@/data/projects";
import { isProjectPublic } from "@/lib/projects";
import type { Testimonial } from "@/lib/types";

export const testimonialsIntro = {
  eyebrow: "Reviews",
  title: "What our partners say.",
  description: "We can tell a lot. The companies we built for can tell it better.",
};

export const testimonials: Testimonial[] = [
  {
    role: "SeatsBrokers · B2B ticketing",
    quote:
      "The public site finally explains the broker desk the way we sell it — inventory, pricing, orders and settlement in one story, without exposing the internal systems.",
  },
  {
    role: "SeatsConnect · B2B distribution",
    quote:
      "Partners can see search, quote, book and fulfil as a clear path. Supply and demand sit in the right places, and enquiries stay inside the partner workflow.",
  },
  {
    role: "The Silver Stitch · Designer blouses",
    quote:
      "The collection is online with prices, studio story and a simple way to ask about a custom blouse. It looks like the brand, not a template shop.",
  },
  {
    role: "Sumit Tyagi · Tyag Raj Law Firm",
    quote:
      "Clients now find the advocates, the courts we cover and both Ghaziabad chambers in plain language. The consultation request opens WhatsApp with the right details.",
  },
  {
    role: "Tyagi & Associates · Delhi NCR",
    quote:
      "Practice areas, the six-step process and chamber details are easy to follow. First-time clients can book a consultation by form, phone or WhatsApp.",
  },
  {
    role: "Zenmen · Bespoke tailoring, New Delhi",
    quote:
      "The atelier finally has a site that shows the silhouettes, the four-step process and how to book an appointment in Lajpat Nagar. It feels like the house, not a catalogue dump.",
  },
  {
    role: "Blessing Mens · Groomswear, Delhi",
    quote:
      "Sherwanis, bandhgalas and wedding suits are browsable by occasion, with prices on the public catalogue. Distant clients can still ask about consultation or delivery.",
  },
  {
    role: "Anuraag Kaushik · Bridal makeup",
    quote:
      "The lookbook, packages and booking contact sit in one place. Bridal, engagement and reception work is easy to understand before anyone writes in.",
  },
  {
    role: "SeatsGroup · Ticketing & live experiences",
    quote:
      "The group site positions the family of products without mixing the brands. Partnership and supplier contacts are clear, and the public story matches how we introduce ourselves.",
  },
  {
    role: "Zynovate · Software studio, Noida",
    quote:
      "Services, the idea-to-launch process and the Amrut.ai case are all on the site. Enquiries come in by form, email and phone — and the company looks like the studio it is.",
  },
];

export const publicTestimonials = testimonials.filter((item) => {
  const project = projects.find((entry) => item.role.startsWith(entry.title));
  return !project || isProjectPublic(project);
});
