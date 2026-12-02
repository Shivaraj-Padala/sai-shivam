/**
 * TESTIMONIALS — only publish genuine feedback, with the client's consent.
 * The entries below are clearly-marked placeholders, not real quotes.
 */
export interface Testimonial {
  quote: string
  name: string
  context: string
  placeholder: boolean
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Placeholder — add a genuine client testimonial here. A good one mentions the type of project and what the client valued most, such as clear planning, help with approvals or quality of construction.',
    name: 'Client name',
    context: 'Residential project · Location',
    placeholder: true,
  },
  {
    quote:
      'Placeholder — a second real testimonial. Ask a recent client for two or three sentences in their own words, and confirm they are happy for their name to appear.',
    name: 'Client name',
    context: 'Commercial project · Location',
    placeholder: true,
  },
  {
    quote:
      'Placeholder — a third real testimonial, ideally from a layout, approvals or planning client so the range of services is represented.',
    name: 'Client name',
    context: 'Layout / approvals project · Location',
    placeholder: true,
  },
]
