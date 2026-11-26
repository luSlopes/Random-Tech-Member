type PictureCardProps = {
  pictureUrl: string;
  name: string;
};

export function PictureCard({ pictureUrl, name }: PictureCardProps) {
  return (
    <div>
      <img
        src={pictureUrl}
        alt={`Foto de ${name}`}
        className="w-[300px] h-[280px] ipad-pro:w-[350px] ipad-pro:h-[330px] max-mobile:w-[230px] max-mobile:h-[220px] rounded-full object-cover picture hover:shadow-2xl hover:mb-[20px]"
      />
    </div>
  );
}
