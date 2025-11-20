// ui elements
import Title from "./Title";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function Hero({ title, image, className = "" }) {
  return (
    <div
      className="bg-cover bg-center bg-fuchsia-200/70  lg:h-50"
    >
      <div className=" container max-w-7xl mx-auto flex relative md:justify-start ssm:justify-start ssm:items-center ssm:w-96 h-full">
        <Title
          isH1={true}
          className="text-[40px] font-black text-violet-700 uppercase md:text-[60px] py-18 md:p-18 md:pl-0 z-10 overflow-hidden"
        >
          {title}
        </Title>
       <FontAwesomeIcon icon="fa-solid fa-guitar"
        className='md:text-6xl ssm:text-4xl text-amber-700/50 
        shadow-amber-800'/> 
      </div>
    </div>
  );
}