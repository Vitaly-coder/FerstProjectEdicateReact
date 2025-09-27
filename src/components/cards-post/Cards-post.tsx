import "./Cards-post.css";

type CardsPostProps = {
  image: string;
  title: string;
  description: string;
};

export default function CardsPost({ image, title, description }: CardsPostProps) {
  return (
    <article className="card-post">
      <img src={image} alt={title} className="card-post-img" />

      <div className="card-post-body">
        <h3 className="card-post-title">{title}</h3>
        <p className="card-post-desc">{description}</p>
      </div>
    </article>
  );
}
