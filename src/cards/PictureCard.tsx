type PictureCardProps = {
  pictureUrl: string;
  name: string;
  onLoad?: () => void;
  onError?: () => void;
};

export function PictureCard({
  pictureUrl,
  name,
  onLoad,
  onError,
}: PictureCardProps) {
  return (
    <div>
      <img
        src={pictureUrl}
        alt={`Foto de ${name}`}
        onLoad={onLoad}
        onError={onError}
        className="w-[300px] h-[280px] ipad-pro:w-[350px] ipad-pro:h-[330px] max-mobile:w-[230px] max-mobile:h-[220px] rounded-full object-cover picture hover:shadow-2xl hover:mb-[20px]"
      />
    </div>
  );
}
