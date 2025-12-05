import ExerciseCard from "./ExerciseCard";

export type ExerciseItem = {
  id: string;
  title: string;
  meta: string;
  imageSrc: string;
};

type Props = {
  items: ExerciseItem[];
};

export default function ExercisesList({ items }: Props) {
  return (
    <div className="list">
      {items.map((it) => (
        <ExerciseCard
          key={it.id}
          title={it.title}
          meta={it.meta}
          imageSrc={it.imageSrc}
          onClick={() => console.log("click", it.id)}
        />
      ))}
    </div>
  );
}
