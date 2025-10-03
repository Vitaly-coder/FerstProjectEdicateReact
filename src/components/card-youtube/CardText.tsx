type CardTextProps = {
  title: string;
  description: string;
};

export default function CardText({ title, description }: CardTextProps) {
  return (
    <div className="mt-2">
      <h3 className="h3">{title}</h3>
      <p className="p">{description}</p>
    </div>
  );
}
