import { useState } from "react";
import type { TechMember } from "./api/database";
import { generateRandomTechMember } from "./functions/generateRandomTechMember";
import "./index.css";
import { InfoCard } from "./cards/InfoCard";
import { PictureCard } from "./cards/PictureCard";
import FocusImg from "@assets/Focus-logo.png";

export function App() {
  const [techMember, setTechMember] = useState<TechMember | null>(null);
  const [isClicked, setIsClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const chooseTechMember = () => {
    if (isLoading) return;

    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
    setIsLoading(true);

    //Lógica de geração, impedir que o membro gerado seja o mesmo do atual
    let generatedTechMember = null;

    do {
      generatedTechMember = generateRandomTechMember();
    } while (generatedTechMember === techMember);

    setTechMember(generatedTechMember);
  };

  return (
    <div className="bg-gray-200 w-full min-h-screen layout">
      <header className="flex flex-col items-center bg-blue-500 rounded-[30px] w-[40%] max-tablet:w-[75%] max-tablet:max-w-[600px] max-tablet:px-6 max-tablet:py-4 ipad-pro:w-[75%] ipad-pro:max-w-[740px] ipad-pro:px-8 ipad-pro:py-5 max-mobile:w-[92%] max-mobile:px-4 max-mobile:py-3 shadows">
        <h1 className="text-4xl ipad-pro:text-5xl max-mobile:text-3xl my-3 max-mobile:my-1 text-center">
          Random picker
        </h1>
        <h2 className="my-1 px-2 text-white text-lg ipad-pro:text-xl max-mobile:text-base text-center">
          Clica no botão e escolha um membro aleatório de tecnologia
        </h2>
        <img
          src={FocusImg}
          alt="Logo da Focus"
          className="absolute w-[100px] h-[100px] left-[70px] top-[70px] logo"
        />
      </header>
      <button
        type="button"
        disabled={isLoading}
        className={`${
          isClicked ? "bg-green-500" : "bg-green-400"
        } w-[240px] h-[50px] ipad-pro:w-[270px] ipad-pro:h-[56px] ipad-pro:text-xl max-mobile:w-[250px] max-mobile:h-[54px] text-lg font-medium rounded-2xl hover:bg-green-500 active:bg-green-500 transition-colors cursor-pointer shadow-2xl disabled:opacity-60 disabled:cursor-not-allowed`}
        onClick={() => chooseTechMember()}
      >
        Gerar
      </button>
      <main className="flex gap-[100px] max-tablet:gap-12 ipad-pro:gap-16 items-center justify-center max-mobile:flex-col max-mobile:gap-10 max-mobile:w-full">
        {isLoading && (
          <div
            role="status"
            aria-label="Carregando membro"
            className="w-14 h-14 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"
          />
        )}
        {techMember !== null && (
          <div
            className={
              isLoading
                ? "opacity-0 absolute pointer-events-none"
                : "contents"
            }
          >
            <PictureCard
              key={techMember.imgUrl}
              pictureUrl={techMember.imgUrl}
              name={techMember.name}
              onLoad={() => setIsLoading(false)}
              onError={() => setIsLoading(false)}
            />
            <InfoCard
              name={techMember.name}
              onCompanySince={techMember.onCompanySince}
              role={techMember.role}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
