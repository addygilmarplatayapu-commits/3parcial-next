import ExerciseThumbnail from "./ExerciseThumbnail";

type Props = {
  title: string;
  meta: string;
  imageSrc: string;
  onClick?: () => void;
};

export default function ExerciseCard({ title, meta, imageSrc, onClick }: Props) {
  return (
    <button className="exerciseCard" onClick={onClick} type="button">
      <div className="cardLeft">
        <ExerciseThumbnail src={imageSrc} alt={title} />
        <div className="cardTexts">
          <div className="cardTitle">{title}</div>
          <div className="cardMeta">{meta}</div>
        </div>
      </div>

      <div className="chev" aria-hidden="true">
        ›
      </div>
    </button>
  );
}
