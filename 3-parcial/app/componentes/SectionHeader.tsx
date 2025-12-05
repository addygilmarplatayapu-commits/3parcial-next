type Props = {
  title: string;
  count: number;
};

export default function SectionHeader({ title, count }: Props) {
  return (
    <div className="sectionHeader">
      <h1 className="sectionTitle">{title}</h1>
      <span className="sectionCount">{count}</span>
    </div>
  );
}
