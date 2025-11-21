import { Link } from "react-router-dom";

export function Navigation() {
    return (
        <>
            <style>{`
                .nav-header {
                    background-color: #388E3C; 
                    color: white;
                    padding: 15px 30px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    position: sticky;
                    top: 0;
                    z-index: 1000;
                }

                .nav-logo {
                    font-size: 22px;
                    font-weight: bold;
                    letter-spacing: 1px;
                    margin: 0;
                }

                .nav-menu {
                    display: flex;
                    gap: 25px;
                }

                .nav-link {
                    color: #e2e8f0;
                    text-decoration: none;
                    font-size: 18px;
                    font-weight: 500;
                    transition: 0.3s ease;
                    padding: 8px 12px;
                    border-radius: 6px;
                }

                .nav-link:hover {
                    background-color: #334155;
                    color: white;
                }

                .nav-link:active {
                    transform: scale(0.95);
                }
            `}</style>

            <header className="nav-header">
                <h1 className="nav-logo">Prueba Viajes</h1>

                <nav className="nav-menu">
                    <Link to="/carros" className="nav-link">Carros</Link>
                    <Link to="/viajes" className="nav-link">Viajes</Link>
                </nav>
            </header>
        </>
    );
}
