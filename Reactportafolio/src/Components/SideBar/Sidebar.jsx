import "./Sidebar.css"

export const Sidebar = () => {
    return(
        <>
            <nav>
                <img src="/src/assets/Perfil.jpeg" alt="perfil" />    
                <span>Alisson Jaramillo</span>        
                <ul>
                    <li>
                        <a href='#SM'>
                            Sobre mi
                        </a>
                    </li>
                    <li>
                        <a href='#HT'>
                            Habilidades Tecnicas
                        </a>
                    </li>
                    <li>
                        <a href='#MP'> 
                            Mis proyectos
                        </a>
                    </li>
                    <li>
                        <a href='#C'>
                            Contacto
                        </a>
                    </li>
                </ul>
            </nav>
        </>
    )
}