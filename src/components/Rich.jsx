// Renders a list of plain strings and { strong } segments.
export default function Rich({ parts }) {
  return parts.map((part, i) =>
    typeof part === 'string' ? (
      <span key={i}>{part}</span>
    ) : (
      <strong key={i}>{part.strong}</strong>
    )
  );
}
