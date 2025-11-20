import CardOpinion from "./CardOpinion";


const Home = () => {

    
    return(
        <>
            <section class="bg-neutral-primary  dark:bg-[url('src/assets/tools.svg')] bg-center ssm:pt-15 md:pt-10">
                <div class="py-8 px-4 mx-auto max-w-7xl text-center lg:py-16 z-10 relative">
                    <div class="w-auto inline-flex items-center p-1 pe-2 mb-4 text-sm text-fg-brand-strong rounded-full bg-brand-softer border border-brand-subtle " role="alert">
                        <span class="bg-green-200/90 text-gray-600 animate-pulse py-0.5 px-2 rounded-full">Nuevo</span>
                        <div class="ms-2 text-sm ssm: font-bold">
                            Felicidades! Menciona el cupón GITSILVIA2025 y obten increíbles promociones en tu primer visita
                        </div>
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 5 7 7-7 7"/></svg>
                    </div>
                    <h1 class="mb-6 text-4xl font-bold tracking-tighter text-gray-200 md:text-5xl lg:text-6xl">Arte en la Comunidad Musical</h1>
                    <p class="mb-8 text-gray-200 font-extrabold rounded-full 
                    md:text-2xl">Experiencia y calidad aportamos una profunda emoción en la comunidad musical</p>
                    <div class="relative grid md:grid-cols-3 ssm:grid-cols-1 pt-0 ssm:px-15 ssm:gap-5">
                        <CardOpinion nombre={"José Luis"} opinion={"Excelente Servicio, me sorprendio la variedad de productos para realizar un regalo a mi hijo"}/>
                        <CardOpinion nombre={"Liliana"} opinion={"Muy amables y respetuosos"}/>
                        <CardOpinion nombre={"Sofía"} opinion={"Confianza en todo momento"}/>
                    </div>
                </div>
                <div class="bg-linear-to-bl dark:from-purple-950 md:w-full md:h-148 ssm:w-full ssm:h-256 absolute top-0 left-0 z-0"></div>
            </section>
        </>
    )
}

export default Home;