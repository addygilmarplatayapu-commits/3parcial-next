type Props = {
  src: string;
  alt: string;
};

export default function ExerciseThumbnail({ src, alt }: Props) {
  return (
    <div className="thumb">
      {/* en Next puedes usar <img> simple para tarea */}
      <img src={src} alt={alt} className="thumbImg" />
    </div>
  );
}
