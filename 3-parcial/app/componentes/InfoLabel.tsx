type Props = {
  text?: string;
};

export default function InfoLabel({ text = "info" }: Props) {
  return <div className="infoLabel">{text}</div>;
}
