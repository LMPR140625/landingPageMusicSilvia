import { Card, Carousel } from "flowbite-react";
import Hero from "./Hero";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
const Services = () => {

    return(
        <>
        <Hero title={"Servicios"} image={""} className=""/>
        <div className="xl:h-120 ssm:translate-x-5 md:translate-x-100 ssm:px-5 ssm:pt-10 ssm:h-60 ssm:w-85 ssm:rounded-full
         md:h-90 md:w-180 " >
            <Carousel class="shadow-2xl  pt-5">

                <Card class="bg-gray-100 dark:bg-white   " >
                    <img class="object-fill w-full rounded-base h-auto md:h-32 md:w-160 mb-4 md:mb-0" src="assets/limpieza.jpg" alt=""/>
                        <div class="flex flex-col justify-between md:p-4 leading-normal">
                            <h5 class="mb-2 text-2xl font-bold tracking-tight text-heading">Limpieza Dental.</h5>
                            <p class="mb-6 text-body">Eliminación de sarro y placa para prevenir enfermedades.</p>
                            
                        </div>
                </Card>

                <Card class="bg-gray-100 dark:bg-white   " >
                    <img class="object-fill w-full rounded-base h-auto md:h-32 md:w-160 mb-4 md:mb-0" src="assets/endodoncia.jpg" alt=""/>
                        <div class="flex flex-col justify-between md:p-4 leading-normal">
                            <h5 class="mb-2 text-2xl font-bold tracking-tight text-heading">Endodoncia.</h5>
                            <p class="mb-6 text-body">Tratamiento de conducto para nervios dañados o infectados.</p>
                        </div>
                </Card>

                <Card class="bg-gray-100 dark:bg-white   " >
                    <img class="object-fill w-full rounded-base h-auto md:h-32 md:w-160 mb-4 md:mb-0" src="assets/ortodoncia.jpg" alt=""/>
                        <div class="flex flex-col justify-between md:p-4 leading-normal">
                            <h5 class="mb-2 text-2xl font-bold tracking-tight text-heading">Ortodoncia.</h5>
                            <p class="mb-6 text-body">Corrección de la alineación de los dientes y problemas de mordida con aparatos.</p>
                        </div>
                </Card>
               
            </Carousel>
        </div>

         <div className="md:pl-100 ssm:pl-10 ssm:pt-80 ssm:pb-10 md:pt-5  md:pb-10">
            <div class="md:w-180 ssm:w-75  border-2 border-amber-300  rounded-base shadow-2xl md:p-6">
                <div class="relative grid md:grid-cols-2 ssm:grid-rows-1 pb-4 ssm:pt-5 items-center">
                    <div className="ssm:px-35">
                        <FontAwesomeIcon icon="fa-solid fa-trophy" 
                        className='text-4xl text-yellow-800/60 font-extrabold'/>
                    </div>
                    <p class="md:px-5 ssm:px-25 ssm:pt-2 ssm:font-semibold text-start text-body 
                    md:text-2xl ssm:text-md uppercase font-sans font-stretch-semi-expanded italic underline">Obturaciones </p>
                </div>
                <div class="relative grid md:grid-cols-2 ssm:grid-rows-1 pb-4 ssm:pt-5 items-center">
                    <div className="ssm:px-35">
                        <FontAwesomeIcon icon="fa-solid fa-trophy" className='text-4xl text-yellow-800/60
                         font-extrabold'/>
                    </div>
                    <p class="md:px-5 ssm:px-25 ssm:pt-2 ssm:font-semibold text-start text-body
                     md:text-2xl ssm:text-md uppercase font-sans font-stretch-semi-expanded italic underline">Extracciones</p>
                </div>
                <div class="relative grid md:grid-cols-2 ssm:grid-rows-1 pb-4 ssm:pt-5 items-center">
                    <div className="ssm:px-35">
                        <FontAwesomeIcon icon="fa-solid fa-trophy" className='text-4xl text-yellow-800/60 font-extrabold'/>
                    </div>
                    <p class="md:px-5 ssm:px-25 ssm:pt-2 ssm:font-semibold text-start text-body 
                    md:text-2xl ssm:text-md uppercase font-sans font-stretch-semi-expanded italic underline">Periodoncia</p>
                </div>
                <div class="relative grid md:grid-cols-2 ssm:grid-rows-1 pb-4 ssm:pt-5 items-center">
                    <div className="ssm:px-35">
                        <FontAwesomeIcon icon="fa-solid fa-trophy" className='text-4xl text-yellow-800/60 font-extrabold'/>
                    </div>
                    <p class="md:px-5 ssm:px-25 ssm:pt-2 ssm:font-semibold text-start text-body 
                    md:text-2xl ssm:text-md uppercase font-sans font-stretch-semi-expanded italic underline">Odontopediatría</p>
                </div>
                <div class="relative grid md:grid-cols-2 ssm:grid-rows-1 pb-4 ssm:pt-5 items-center">
                    <div className="ssm:px-35">
                        <FontAwesomeIcon icon="fa-solid fa-trophy" className='text-4xl text-yellow-800/60 font-extrabold'/>
                    </div>
                    <p class="md:px-5 ssm:px-25 ssm:pt-2 ssm:font-semibold text-body
                     md:text-2xl ssm:text-md uppercase font-sans text-justify italic underline">Rehabilitación oral</p>
                </div>
            </div>
        </div> 
        </>
    )
}

export default Services;