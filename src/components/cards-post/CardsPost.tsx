type SidebarCardProps = {
  image: string;
  alt: string;
  text: string;
};

export default function CardsPost({ image, alt, text }: SidebarCardProps) {
  return (
    <div className="bg-card rounded-lg shadow-md p-4 overflow-hidden">
      <img
        src={image}
        alt={alt}
        className="w-20 h-20 object-cover rounded float-left mr-4 mb-2"
      />
      <p className="p">{text}</p>
    </div>
  );
}
