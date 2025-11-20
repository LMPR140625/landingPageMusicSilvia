import Contacto from "./Contacto";
import Hero from "./Hero";


const Locations = () => {
    return(
            <>
            <Hero title={"Contacto"} image={""} className=""/>

            <div class=" bg-neutral-primary-soft  p-6 items-center  rounded-base shadow-xs pt-5">
                
                <div class=" md:inline-flex items-center">                    
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d939.9400554388557!2d-99.03038097063903!3d19.551905200000014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f01418b8671f%3A0x82b7ab7284da1ef9!2sDENTAL%20AZTECA!5e0!3m2!1ses!2smx!4v1652183326479!5m2!1ses!2smx" 
                    className="md:w-250 md:h-120 ssm:w-90 ssm:h-90"  ></iframe>
                    <div className=" pt-0 px-15 ">
                    <Contacto/>
                    </div>    
                </div>  

                            
            </div>


            <div>
                
                
            </div>
            </>
        )
};

export default Locations;