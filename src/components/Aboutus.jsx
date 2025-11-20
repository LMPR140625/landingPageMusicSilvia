import Hero from "./Hero";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Aboutus = () =>{

    const descripcion = `Cada cliente es recibido con una sonrisa, escuchado con atención y cortesía creamos un armonioso ambiente para que nuestros clientes queden satisfechos, 
    no solo por los artículos, sino por cómo se sienten tratados.`;


     const descripcion2 = ` Hoy, Cuerdas Musicales es una compañía en donde encontraras una gran variedad de instrumentos musicales y es reconocida en su comunidad.
     Ha crecido en tamaño por su pasión, constancia y energía para que nuestros clientes disfruten de la música y conectar a las generaciones a través del tiempo en el arte musical.
     Experimentando los cambios a menudo los jóvenes redescubren melodías popularizando las preferencias musicales, 
     apoyamos con los mejores instrumentos de calidad para despertar emociones y en Cuerdas Musicales es el mayor logro.`;

     const mision = `Brindar un servicio de excelencia es nuestra misión contribuir con la calidez humana, creando ese momento especial para descubrir tu instrumento ideal que resonara contigo.
    Reflejamos el compromiso continuo y la creación de vínculos sociales para compartir gustos musicales.`;

     const vision = `Convertirnos en un referente para nuestra comunidad, reconocidos por brindar una relación integral y un compromiso genuino acompañada de una pronta respuesta a sus necesidades 
     es ir más allá de un intercambio comercial, planteamos crear una experiencia auténtica para nuestros clientes. Aspiramos a transformar cada visita y fundar un momento más profundo y significativo...`;

    return(
        <>
           <div className="">
                <Hero title={"Conocenos"} image={""} className=""/>                
            </div> 

            <div className=" ssm:px-10 ssm:pt-10 md:pt-10 md:pb-10 md:px-10 md:pr-10">
                <div class=" bg-neutral-primary-soft p-6 border border-default
                  md:rounded-base shadow-xs  ">
                    <img class="object-cover rounded-lg md:w-120 md:translate-x-40 ssm:w-100" src="assets/procon.jpg" alt=""/>
                    <div class=" md:p-4 ssm:w-60 md:w-200 my-4 text-justify ">
                        <h5 class="mb-2 text-2xl pt-5 font-bold tracking-tight text-heading">Un plan de vida musical.</h5>
                        <p class=" ssm:text-md">{descripcion}</p>
                        <p class="ssm:text-md text-justify">{descripcion2}</p>
                    </div>
                </div>
            </div>

            <div className="pt-5 pb-10 px-10 pr-10">
                <div class="grid mb-8 bg-neutral-primary-soft border border-default rounded-base shadow-xs md:mb-12 md:grid-cols-2">
                    <figure class="flex flex-col items-center justify-center p-8 text-center border-b border-default rounded-t-base md:rounded-t-none md:rounded-ss-base md:border-e">
                        <blockquote class="max-w-2xl mx-auto mb-4 text-body lg:mb-8">
                            <figcaption class="flex items-center justify-center">
                            <FontAwesomeIcon icon="fa-solid fa-bullseye" className='text-6xl text-cyan-800/60 font-extrabold'/>
                        </figcaption>  
                            <h3 class="text-lg font-semibold text-heading pt-10">MISION</h3>
                            <p class="my-4 text-justify">{mision}</p>
                        </blockquote>                          
                    </figure>
                    <figure class="flex flex-col items-center justify-center p-8 text-center border-b border-default md:rounded-se-base">
                        <figcaption class="flex items-center justify-center ">
                            <FontAwesomeIcon icon="fa-solid fa-eye" className='text-6xl text-cyan-800/60 font-extrabold'/>
                        </figcaption>   
                        <blockquote class="max-w-2xl mx-auto mb-4 text-body lg:mb-8">
                            <h3 class="text-lg font-semibold text-heading pt-10">VISION</h3>
                            <p class="my-4 text-justify">{vision}</p>
                        </blockquote>                         
                    </figure>
                </div>
            </div>
        </>
    );
}

export default Aboutus;