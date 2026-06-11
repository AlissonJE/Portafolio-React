import "./Sidebar.css"

export const Sidebar = () => {
    return(
        <>
            <nav>
                <img src="/src/assets/Perfil.jpeg" alt="perfil" />    
                <span>Alisson Jaramillo</span>        
                <ul>
                    <li>
                        <a href=''>
                            Sobre mi
                        </a>
                    </li>
                    <li>
                        <a href=''>
                            Habilidades Tecnicas
                        </a>
                    </li>
                    <li>
                        <a href=''> 
                            Mis proyectos
                        </a>
                    </li>
                    <li>
                        <a href=''>
                            Contacto
                        </a>
                    </li>
                </ul>
            </nav>
        </>
    )
}