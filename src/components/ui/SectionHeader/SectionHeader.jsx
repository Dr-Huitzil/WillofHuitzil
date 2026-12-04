// src/components/ui/SectionHeader/SectionHeader.jsx
// Shared serif title header used by portfolio sections.

/**
 * @param {object} props
 * @param {string} props.title - Section heading text (e.g. "Selected Works").
 * @param {string} [props.as]  - Heading element to render ("h2" | "h1"). Defaults to "h2".
 */
const SectionHeader = ({ title, as: Tag = 'h2' }) => (
  <Tag className="serif-header serif-glow section-title">{title}</Tag>
);

export default SectionHeader;
