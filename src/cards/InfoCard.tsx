import { type TechMember } from "@/api/database";

export function InfoCard(props: Omit<TechMember, "imgUrl">) {
  return (
    <div className="bg-gray-300 rounded-3xl flex flex-col gap-2 text-gray-900 w-[300px] min-h-[250px] ipad-pro:w-[350px] ipad-pro:min-h-[285px] ipad-pro:p-2 max-mobile:w-[88vw] max-mobile:max-w-[320px] pb-4 shadow-2xl hover:mb-[20px] ">
      <h3 className="text-inherit text-3xl self-center-safe py-4">
        {props.name}
      </h3>

      <h3 className=" px-4 text-inherit text-lg">
        <strong>Cargo </strong>
        <br />
        {props.role}
      </h3>
      <h3 className="px-4 text-inherit">
        <strong>Semestre de ingresso</strong>
      </h3>
      <p className="px-4 text-inherit">{props.onCompanySince}</p>
    </div>
  );
}
