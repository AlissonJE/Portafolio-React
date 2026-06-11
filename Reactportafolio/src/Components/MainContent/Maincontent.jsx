import "./Maincontent.css"

export const Maincontent = () => {
    return(
        <>  
            <main>
                <div className="DM" id="SM">
                    <h1>
                        Sobre mi
                    </h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Dolorum non voluptas consequatur architecto iste velit illum culpa odit, 
                        totam corporis id neque eos cupiditate. Sapiente dolores delectus impedit
                        explicabo optio rem eligendi enim laboriosam hic. Repellendus possimus vero
                        hic praesentium. 
                        Officiis, ad corporis aliquid fuga soluta itaque reiciendis doloribus magnam?
                    </p>
                </div>
                <div className="DM" id="HT">
                    <h1>
                        Habilidades Tecnicas
                    </h1>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
                        Dolor obcaecati cumque consequuntur veritatis aspernatur 
                        soluta molestias fugiat, dolore consequatur repudiandae.
                    </p>
                </div>
                <div className="DM" id="MP">
                    <h1>
                        Mis proyectos
                    </h1>
                    <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                        Nemo nulla ea quibusdam eum totam, quasi ex officiis alias facilis voluptates earum,
                         nisi ipsum neque impedit quia esse quo incidunt. Ipsum?
                    </p>
                </div>
                <div className="DM" id="C">
                    <h1>
                        Contacto
                    </h1>
                    <ul>
                        <li>
                            <a href="https://co.linkedin.com/" target="blank">
                                Linkedin 
                            </a>
                        </li>
                        <li>
                            <a href="https://www.whatsapp.com/?lang=es" target="blank"> 
                                WhatSapp
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/AlissonJE" target="blank">
                                GitHub
                            </a>
                        </li>
                    </ul>
                </div>
            </main>
        </>
    )
}