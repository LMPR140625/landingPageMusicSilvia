import Title from "./Title";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Contacto = () => {

    return(
      <>
        <div className=" pt-15" >
          <div className="grid grid-cols-1">
               <div className="md:translate-x-50 ssm:translate-x-22">
                <FontAwesomeIcon icon="fa-solid fa-hospital" className='text-6xl text-blue-900/90 
                animate-pulse shadow-2xl font-extrabold  '/>
               </div>
              <h3
                className="col-start-1 md:text-lg ssm:text-xl text-justify 
                md:font-normal ssm:font-semibold text-black  pt-5">
                Los horarios y medios de comunicación en los cuales se les puede antender son los siguientes:
              </h3>
          </div>
          <div className=" grid grid-rows-4 pt-5 md:gap-6 ssm:gap-1 mx-auto">
              <div className="grid grid-col-1 ">
                <div className="flex flex-col md:gap-9 ssm:gap-4 lg:flex-row ">
                  <FontAwesomeIcon icon="fa-solid fa-clock" className='place-items-center text-4xl 
                  md:translate-x-5 ssm:translate-x-22 text-blue-900/90 animate-pulse shadow-2xl font-extrabold'/>
                  <p
                  className=" text-sm  font-normal text-black ssm:px-5 ssm:font-semibold text-justify pt-1">
                  Lunes a Viernes de 9:00 a 18:00 Sábado de 9:00 a 13:00
                </p>
                </div>                                
              </div>
              <div className="grid grid-col-1">
               <div className="flex flex-col md:gap-9 ssm:gap-4 lg:flex-row ">
                <FontAwesomeIcon icon="fa-solid fa-earth-americas" className='place-items-center text-4xl 
                md:translate-x-5 ssm:translate-x-22 text-blue-900/90 animate-pulse shadow-2xl font-extrabold'/>
              <p
                className="  text-sm  font-normal text-black ssm:px-5 ssm:font-semibold text-justify ">
                Adolfo López Mateos (Av. R-1) Manzana 38 Lote 8, Industrias Ecatepec, 55100 
                Ecatepec de Morelos, Méx.
              </p>
               </div>
              </div>
              <div className="grid grid-col-1 ssm:pt-5">
               <div className="flex flex-col md:gap-9 ssm:gap-4 lg:flex-row ">
                <FontAwesomeIcon icon="fa-solid fa-envelope" className='place-items-center text-4xl 
                md:translate-x-5 ssm:translate-x-22 text-blue-900/90 animate-pulse shadow-2xl 
                font-extrabold'/>
              <p
                className="  text-sm  font-normal text-black ssm:px-5 ssm:font-semibold text-justify pt-1 ">
                Envíanos un correo a: detal_azteca@gmail.com
              </p>
               </div>
              </div>
              <div className="grid grid-col-1">
               <div className="flex flex-col md:gap-9 ssm:gap-3 lg:flex-row ">
                <FontAwesomeIcon icon="fa-solid fa-phone-volume" className='place-items-center text-4xl 
                md:translate-x-5 ssm:translate-x-22 text-blue-900/90 animate-pulse shadow-2xl font-extrabold'/>
              <p
                className="  text-black ssm:px-7  ssm:font-semibold  pt-1">
                Tel. (55) 1122-3344
              </p>
               </div>
              </div>
          </div>
        </div>
      </>
    )
    
}

export default Contacto;