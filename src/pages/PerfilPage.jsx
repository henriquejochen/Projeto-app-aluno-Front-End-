import { useState, useEffect } from 'react';
import { useUsuario } from '../context/UsuarioContext';
import { buscarUsuario } from '../services/githubService';
import Menu from '../components/Menu';

export default function PerfilPage() {
    const { usuario } = useUsuario();
    const [dados, setDados] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function carregar() {
            try {
                const d = await buscarUsuario(usuario || 'github');
                setDados(d);
            } catch (err) {
                setErro(err.message);
            } finally {
                setLoading(false);
            }
        }
        carregar();
    }, [usuario]);

    return (
        <div className="dashboard">
            <Menu />
            <div className="dashboard__container">
                <div className="welcome">
                    <h2>Perfil</h2>
                    <p>Seus dados do GitHub.</p>
                </div>
                {loading && <p>Carregando perfil...</p>}
                {erro && <p className="erro">{erro}</p>}
                {dados && (
                    <div className="card">
                        <div className="card__body">
                            <img className="perfil__avatar" src={dados.avatar_url} alt="Avatar" />
                            <h3 className="card__title">{dados.name || dados.login}</h3>
                            <p className="card__description">@{dados.login}</p>
                            {dados.bio && <p className="card__description" style={{marginTop:8}}>{dados.bio}</p>}
                            {dados.location && <p className="card__description">📍 {dados.location}</p>}
                            <p className="card__description" style={{marginTop:8}}>
                                {dados.public_repos} repositórios públicos &nbsp;·&nbsp; {dados.followers} seguidores &nbsp;·&nbsp; {dados.following} seguindo
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
